# Invitation system — implementation specification

## Intended user experience

1. A VINTA administrator signs into a protected admin area.
2. The administrator chooses an invitation scope (the college group), expiry, and optionally a usage limit. The first release defaults to single-use.
3. The server generates a high-entropy random token using a cryptographically secure random number generator.
4. Only a hash of the token is stored in PostgreSQL. The raw token is shown once to the administrator and is not recoverable from the database.
5. The administrator shares the code privately with the intended student.
6. The student submits the code. A server-side transaction validates its hash, expiry, revocation status, remaining uses, and group scope, then consumes the invitation atomically.
7. The student completes username registration. Membership is created only after all checks succeed.
8. Administrators can revoke unused invitations and inspect metadata such as creation, expiry, use status, and creator. Do not expose invite codes or a public member directory.

## Security requirements

- Generate tokens with a cryptographically secure random generator (at least 128 bits of entropy; prefer 256 bits).
- Store a keyed or cryptographic hash, never plaintext invitation tokens.
- Validate and consume tokens on the server, never in client-only code.
- Use a database transaction / atomic RPC to prevent two simultaneous requests redeeming the same single-use token.
- Enforce expiry, revocation, group scope, usage count, and admin permissions in database policies and server-side logic.
- Rate-limit validation attempts and avoid responses that reveal whether a particular token exists.
- Never place invitation tokens in analytics, application logs, URLs, screenshots, or Git.
- Keep admin actions auditable without logging raw secrets.
- Do not create an admin account or issue a real invitation until authentication and authorization are implemented.

## Proposed database fields

- id UUID primary key
- group_id UUID foreign key
- token_hash text unique
- created_by UUID foreign key
- created_at timestamptz
- expires_at timestamptz
- max_uses integer default 1
- uses integer default 0
- revoked_at timestamptz nullable

## Current status

This is a design specification only. The invitation gateway in the website is a visual preview and does not validate or issue codes. A usable invitation flow requires the Supabase schema, server-side validation, admin authentication, and RLS policies.
