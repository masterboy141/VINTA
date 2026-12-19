# VINTA Phase 2 — database foundation

## Migration 0001

Apply `supabase/migrations/20261219000100_vinta_core.sql` in the Supabase SQL Editor.

This migration creates:
- `profiles`: private profile row linked to Supabase Auth UUID; username is initially nullable and unique case-insensitively once set.
- `groups`: private group metadata.
- `group_memberships`: owner/moderator/member role assignments.
- `invitations`: hashed token metadata only; no plaintext invitation token is stored.

It also adds a profile-on-auth-user trigger, membership predicate functions, and RLS policies.

## Important authentication decision

Supabase's standard password sign-in uses email or phone identifiers. It does not provide native username/password sign-in. This migration deliberately does not invent email addresses, store passwords, or pretend username authentication exists. The supported username-only authentication and recovery design must be selected and threat-reviewed before enabling registration.

## Safe initial limitations

- No group or owner is created automatically.
- No user can promote themselves to owner or moderator.
- No client can insert/update/delete memberships or invitations.
- No invitation redemption function exists yet.
- Profiles are private to their owner; no public user directory.
- There are no message or attachment tables in this migration.
- No end-to-end encryption is implemented by this migration.

## Verification after applying

In Supabase SQL Editor, run:

```sql
select table_name
from information_schema.tables
where table_schema = 'public'
  and table_name in ('profiles', 'groups', 'group_memberships', 'invitations')
order by table_name;
```

Expected: four rows.

Then verify RLS:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('profiles', 'groups', 'group_memberships', 'invitations')
order by tablename;
```

Expected: all four have `rowsecurity = true`.

Do not paste service-role or secret keys into browser code, GitHub, or chat.
