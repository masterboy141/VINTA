# Phase 2 — Username-only authentication decision

## Requirement

Students register with a unique username and a password/recovery method. No phone number or email address is required or shown to other members.

## Important Supabase constraint

Supabase Auth's standard password sign-in expects an email or phone identity. A username is not a native password sign-in identifier. Do not invent synthetic email addresses or expose a service-role key in the browser as a shortcut.

## Proposed implementation to review

Before writing production authentication, choose one of these explicit designs:

1. A dedicated authentication service that accepts username/password, hashes passwords with Argon2id on the server, issues secure HttpOnly session cookies, applies rate limits and provides a carefully designed user-held recovery flow; or
2. Supabase anonymous authentication with a separate, reviewed account-recovery/linking design. This must explain how a student can recover an account after losing browser storage without phone/email.

The selected design must support unique usernames, username changes, session revocation, account deletion, brute-force protection, CSRF protection where applicable, and safe recovery. Usernames are public labels, never secrets or authentication tokens.

## Database identity

Use an immutable random UUID as the internal user ID. Enforce username uniqueness case-insensitively in PostgreSQL. Do not use a username as a foreign key.

## No production claims yet

The current UI forms remain disabled. No passwords are collected or stored. Do not mark authentication complete until implementation, threat review, and automated tests pass.
