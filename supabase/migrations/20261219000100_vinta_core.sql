-- VINTA Phase 2 / migration 0001
-- Core identity, group membership and invitation metadata.
-- Safe baseline only: no password storage, no plaintext invite tokens,
-- no public member directory, and no client-side invitation issuance.

begin;

-- gen_random_uuid() is built into supported PostgreSQL versions; no extension needed.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_format check (
    username is null or username ~ '^[A-Za-z0-9_]{3,24}$'
  )
);

create unique index if not exists profiles_username_unique_ci
  on public.profiles (lower(username))
  where username is not null;

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.group_memberships (
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member'
    check (role in ('owner', 'moderator', 'member')),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create index if not exists group_memberships_user_idx
  on public.group_memberships(user_id);

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  token_hash text not null unique,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  max_uses integer not null default 1 check (max_uses between 1 and 100),
  uses integer not null default 0 check (uses >= 0 and uses <= max_uses),
  revoked_at timestamptz,
  constraint invitations_expiry_after_creation check (expires_at > created_at)
);

create index if not exists invitations_group_idx
  on public.invitations(group_id, created_at desc);

-- A newly authenticated Supabase user gets a private profile row.
-- Username remains unset until the reviewed username-registration flow runs.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_vinta on auth.users;
create trigger on_auth_user_created_vinta
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

-- SECURITY DEFINER membership predicates avoid recursive RLS evaluation.
create or replace function public.is_group_member(target_group_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.group_memberships gm
    where gm.group_id = target_group_id
      and gm.user_id = (select auth.uid())
  );
$$;

create or replace function public.has_group_role(target_group_id uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.group_memberships gm
    where gm.group_id = target_group_id
      and gm.user_id = (select auth.uid())
      and gm.role = any(allowed_roles)
  );
$$;

revoke all on function public.is_group_member(uuid) from public;
revoke all on function public.has_group_role(uuid, text[]) from public;
grant execute on function public.is_group_member(uuid) to authenticated;
grant execute on function public.has_group_role(uuid, text[]) to authenticated;

alter table public.profiles enable row level security;
alter table public.groups enable row level security;
alter table public.group_memberships enable row level security;
alter table public.invitations enable row level security;

-- Profiles are private by default: users can read/update only themselves.
drop policy if exists "profiles_select_self" on public.profiles;
create policy "profiles_select_self"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- A group and its membership roster are visible only to current members.
drop policy if exists "groups_select_members" on public.groups;
create policy "groups_select_members"
  on public.groups for select to authenticated
  using (public.is_group_member(id));

drop policy if exists "memberships_select_group_members" on public.group_memberships;
create policy "memberships_select_group_members"
  on public.group_memberships for select to authenticated
  using (public.is_group_member(group_id));

-- No client-side insert/delete/update policies for memberships or invitations.
-- Those actions must be added through audited server-side workflows after
-- username-only authentication and the initial owner bootstrap are reviewed.

revoke all on public.profiles from anon, authenticated;
revoke all on public.groups from anon, authenticated;
revoke all on public.group_memberships from anon, authenticated;
revoke all on public.invitations from anon, authenticated;

grant select, update on public.profiles to authenticated;
grant select on public.groups to authenticated;
grant select on public.group_memberships to authenticated;
-- Intentionally no direct authenticated/anon grants on invitations.

commit();
