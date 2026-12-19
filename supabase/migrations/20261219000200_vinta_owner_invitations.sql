-- VINTA Phase 2 / migration 0002
-- Owner bootstrap, invitation lifecycle, moderator cap and audit trail.
-- Invitation tokens are returned once and stored only as SHA-256 hashes.

begin;

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.admin_audit_events (
  id bigint generated always as identity primary key,
  actor_user_id uuid references public.profiles(id) on delete set null,
  group_id uuid references public.groups(id) on delete set null,
  event_type text not null check (event_type in (
    'owner_bootstrapped',
    'invitation_created',
    'invitation_revoked',
    'invitation_redeemed',
    'member_role_changed'
  )),
  target_user_id uuid references public.profiles(id) on delete set null,
  invitation_id uuid references public.invitations(id) on delete set null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_events_group_created_idx
  on public.admin_audit_events(group_id, created_at desc);

alter table public.admin_audit_events enable row level security;
revoke all on public.admin_audit_events from anon, authenticated;

-- One-time owner bootstrap. Invoke manually from the Supabase SQL Editor
-- after creating the owner's private Supabase Auth account. Never expose this
-- function to anon/authenticated clients.
create or replace function public.bootstrap_vinta_owner(
  p_owner_user_id uuid,
  p_group_name text,
  p_group_slug text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_group_id uuid;
begin
  if exists (select 1 from public.group_memberships where role = 'owner') then
    raise exception 'VINTA owner has already been bootstrapped';
  end if;

  if not exists (select 1 from auth.users where id = p_owner_user_id) then
    raise exception 'The supplied user ID does not exist in Supabase Auth';
  end if;

  insert into public.profiles (id)
  values (p_owner_user_id)
  on conflict (id) do nothing;

  insert into public.groups (name, slug, created_by)
  values (p_group_name, p_group_slug, p_owner_user_id)
  returning id into new_group_id;

  insert into public.group_memberships (group_id, user_id, role)
  values (new_group_id, p_owner_user_id, 'owner');

  insert into public.admin_audit_events (
    actor_user_id, group_id, event_type, target_user_id, details
  ) values (
    p_owner_user_id, new_group_id, 'owner_bootstrapped', p_owner_user_id,
    jsonb_build_object('group_name', p_group_name, 'group_slug', p_group_slug)
  );

  return new_group_id;
end;
$$;

revoke all on function public.bootstrap_vinta_owner(uuid, text, text) from public, anon, authenticated;

-- Moderator assignment is owner-only and capped at three per group.
create or replace function public.set_vinta_member_role(
  p_group_id uuid,
  p_target_user_id uuid,
  p_new_role text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  moderator_count integer;
begin
  if auth.uid() is null
     or not public.has_group_role(p_group_id, array['owner']::text[]) then
    raise exception 'Only the group owner may change member roles';
  end if;

  if p_new_role not in ('member', 'moderator') then
    raise exception 'Role must be member or moderator';
  end if;

  if not exists (
    select 1 from public.group_memberships
    where group_id = p_group_id and user_id = p_target_user_id
  ) then
    raise exception 'Target user is not a member of this group';
  end if;

  if p_new_role = 'moderator' then
    select count(*) into moderator_count
    from public.group_memberships
    where group_id = p_group_id and role = 'moderator'
      and user_id <> p_target_user_id;

    if moderator_count >= 3 then
      raise exception 'VINTA allows a maximum of three moderators per group';
    end if;
  end if;

  update public.group_memberships
  set role = p_new_role
  where group_id = p_group_id and user_id = p_target_user_id;

  insert into public.admin_audit_events (
    actor_user_id, group_id, event_type, target_user_id, details
  ) values (
    auth.uid(), p_group_id, 'member_role_changed', p_target_user_id,
    jsonb_build_object('new_role', p_new_role)
  );
end;
$$;

-- Generate a high-entropy invitation. Plaintext token is returned only once.
create or replace function public.create_vinta_invitation(
  p_group_id uuid,
  p_expiry_hours integer default 24
)
returns table(invitation_code text, invitation_id uuid, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  raw_token text;
  new_invitation_id uuid;
  expiry_time timestamptz;
begin
  if auth.uid() is null
     or not public.has_group_role(p_group_id, array['owner','moderator']::text[]) then
    raise exception 'Only group administrators may create invitations';
  end if;

  if p_expiry_hours < 1 or p_expiry_hours > 168 then
    raise exception 'Invitation expiry must be between 1 and 168 hours';
  end if;

  raw_token := encode(extensions.gen_random_bytes(24), 'hex');
  expiry_time := now() + make_interval(hours => p_expiry_hours);

  insert into public.invitations (
    group_id, token_hash, created_by, expires_at, max_uses
  ) values (
    p_group_id,
    encode(extensions.digest(convert_to(raw_token, 'UTF8'), 'sha256'), 'hex'),
    auth.uid(),
    expiry_time,
    1
  )
  returning id into new_invitation_id;

  insert into public.admin_audit_events (
    actor_user_id, group_id, event_type, invitation_id, details
  ) values (
    auth.uid(), p_group_id, 'invitation_created', new_invitation_id,
    jsonb_build_object('expires_at', expiry_time, 'max_uses', 1)
  );

  return query select raw_token, new_invitation_id, expiry_time;
end;
$$;

create or replace function public.redeem_vinta_invitation(p_invitation_code text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  invitation_row public.invitations%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in before redeeming an invitation';
  end if;

  if p_invitation_code is null or length(p_invitation_code) < 32
     or length(p_invitation_code) > 128 then
    raise exception 'Invitation code is invalid or unavailable';
  end if;

  select * into invitation_row
  from public.invitations
  where token_hash = encode(
    extensions.digest(convert_to(p_invitation_code, 'UTF8'), 'sha256'),
    'hex'
  )
  for update;

  if not found
     or invitation_row.revoked_at is not null
     or invitation_row.expires_at <= now()
     or invitation_row.uses >= invitation_row.max_uses then
    raise exception 'Invitation code is invalid, expired, revoked or already used';
  end if;

  insert into public.group_memberships (group_id, user_id, role)
  values (invitation_row.group_id, auth.uid(), 'member')
  on conflict (group_id, user_id) do nothing;

  update public.invitations
  set uses = uses + 1
  where id = invitation_row.id;

  insert into public.admin_audit_events (
    actor_user_id, group_id, event_type, invitation_id
  ) values (
    auth.uid(), invitation_row.group_id, 'invitation_redeemed', invitation_row.id
  );

  return invitation_row.group_id;
end;
$$;

create or replace function public.revoke_vinta_invitation(p_invitation_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_group_id uuid;
begin
  select group_id into target_group_id
  from public.invitations
  where id = p_invitation_id;

  if target_group_id is null
     or auth.uid() is null
     or not public.has_group_role(target_group_id, array['owner','moderator']::text[]) then
    raise exception 'Invitation not found or permission denied';
  end if;

  update public.invitations
  set revoked_at = coalesce(revoked_at, now())
  where id = p_invitation_id;

  insert into public.admin_audit_events (
    actor_user_id, group_id, event_type, invitation_id
  ) values (
    auth.uid(), target_group_id, 'invitation_revoked', p_invitation_id
  );
end;
$$;

create or replace function public.list_vinta_invitations(p_group_id uuid)
returns table(
  id uuid,
  created_at timestamptz,
  expires_at timestamptz,
  uses integer,
  max_uses integer,
  revoked_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
     or not public.has_group_role(p_group_id, array['owner','moderator']::text[]) then
    raise exception 'Only group administrators may view invitations';
  end if;

  return query
  select i.id, i.created_at, i.expires_at, i.uses, i.max_uses, i.revoked_at
  from public.invitations i
  where i.group_id = p_group_id
  order by i.created_at desc;
end;
$$;

revoke all on function public.set_vinta_member_role(uuid, uuid, text) from public, anon;
revoke all on function public.create_vinta_invitation(uuid, integer) from public, anon;
revoke all on function public.redeem_vinta_invitation(text) from public, anon;
revoke all on function public.revoke_vinta_invitation(uuid) from public, anon;
revoke all on function public.list_vinta_invitations(uuid) from public, anon;

grant execute on function public.set_vinta_member_role(uuid, uuid, text) to authenticated;
grant execute on function public.create_vinta_invitation(uuid, integer) to authenticated;
grant execute on function public.redeem_vinta_invitation(text) to authenticated;
grant execute on function public.revoke_vinta_invitation(uuid) to authenticated;
grant execute on function public.list_vinta_invitations(uuid) to authenticated;

commit;
