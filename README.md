# VINTA — Anonymous College Messenger

A privacy-first, invite-only group messaging web application for college communities.

## Current status

**Phase 1 foundation only.** This repository currently contains the application scaffold and design foundation. Authentication, invitations, real-time messaging, media uploads, moderation, and end-to-end encryption are not yet implemented. Do not use this build for real conversations or sensitive information.

## Product principles

- Pseudonymous usernames; no phone-number registration.
- Invite-only membership.
- End-to-end encryption designed and reviewed before production use.
- Client-side encryption of messages and attachments.
- Minimal metadata collection and strict access controls.
- Reporting is user-initiated: a reporter explicitly chooses what decrypted content to disclose.

## Planned stack

- Next.js App Router, React, TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Realtime and private Storage
- libsodium for vetted cryptographic primitives
- Vercel deployment

## Development phases

1. Responsive interface and navigation.
2. Supabase connection and username-based authentication.
3. Invitation and membership management.
4. Real-time encrypted group messaging.
5. Reviewed end-to-end key management and attachment encryption.
6. Safety controls, security tests and independent review.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The environment file contains placeholders only. No service credentials should be committed.

## Security notes

- Never commit secrets, service-role keys, recovery secrets, private keys, or real user data.
- A public GitHub repository exposes its source code to everyone. Change this repository to **Private** before adding sensitive project configuration or operational details.
- UI labels must not claim encryption, authentication, privacy guarantees, or moderation functionality before those systems are actually implemented and tested.
- E2EE does not conceal all metadata. Membership, message timing, IP/network data and traffic patterns may remain visible depending on architecture.
- Moderation of E2EE messages requires the reporting user to intentionally disclose selected content; the server cannot silently inspect ciphertext.

## License

No license has been selected yet. All rights remain with the repository owner.
