# VINTA Phase 2 — owner and invitation system

Apply migration `supabase/migrations/20261219000200_vinta_owner_invitations.sql` only after migration 0001 has succeeded.

## What it adds

- One-time SQL-editor-only owner bootstrap function.
- Owner-only moderator assignment with a hard maximum of three moderators per group.
- Invitation generation restricted to group owners and moderators.
- 24-hour default expiry; allowed range 1–168 hours.
- Single-use, high-entropy invitation tokens.
- Only SHA-256 token hashes are stored.
- Atomic invitation redemption with row locking.
- Invitation revocation and admin-only invitation listing.
- Administrative audit events.

## Owner bootstrap prerequisites

The owner must first have an Auth user row. Do not create a fake public identity or expose the owner's email. Supabase's standard password Auth is email/phone based, not native username/password. Decide and implement the private owner sign-in/recovery flow before creating the Auth user.

Once the owner Auth user exists, get that user's UUID from Supabase Authentication > Users. Then, in SQL Editor, run this once, replacing the UUID and group name/slug:

```sql
select public.bootstrap_vinta_owner(
  'OWNER_AUTH_USER_UUID',
  'VINTA College',
  'vinta-college'
);
```

This function is revoked from browser roles and must only be run manually in SQL Editor. It refuses to run if an owner membership already exists.

## Invitation RPCs

- `create_vinta_invitation(group_id, 24)`: returns plaintext code once plus ID and expiry.
- `redeem_vinta_invitation(code)`: requires an authenticated user; atomically consumes one use and adds membership.
- `revoke_vinta_invitation(invitation_id)`: owner/moderator only.
- `list_vinta_invitations(group_id)`: owner/moderator only; never returns token hashes.
- `set_vinta_member_role(group_id, target_user_id, 'moderator'|'member')`: owner only; max three moderators.

## Important limitations

The SQL functions are backend primitives, not a finished admin UI or authentication system. Do not expose the SQL Editor bootstrap function through an API. Do not add a Supabase service-role key to browser variables. Username-only authentication and account recovery remain a separate design and implementation task.
