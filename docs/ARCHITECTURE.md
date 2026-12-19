# VINTA Architecture Notes

## Phase 1 — Present repository state

The current code is a client-rendered landing page and visual chat preview. It deliberately does not accept invitations, authenticate accounts, send messages, persist chat data, or claim encryption.

## Target high-level architecture

- **Web client:** Next.js App Router, TypeScript, accessible responsive UI.
- **Identity:** Random internal account ID plus a unique pseudonymous username. Username is a display identifier, not a credential.
- **Authentication:** Password-derived or passkey-based account access with a user-held recovery mechanism. Avoid phone/email requirements. Passwords must be securely hashed by an authentication system; do not store plaintext passwords.
- **Backend:** Supabase PostgreSQL and Realtime. RLS policies enforce group membership on every relevant row.
- **Invitations:** High-entropy, single-use tokens. Store only a cryptographic hash of each token; enforce expiry, revocation, use limit, and group scope server-side.
- **Messages:** Client-encrypted payloads; server stores ciphertext, nonce/metadata needed for protocol operation, and opaque sender/group identifiers.
- **Attachments:** Encrypt locally before upload. Store encrypted bytes in private object storage and distribute file keys only inside encrypted message payloads.
- **Key management:** Device identity keys and group epoch keys managed client-side. Group key updates must be authenticated and delivered only to current members.

## E2EE protocol work required before implementation

Do not treat a shared symmetric key copied into every client as a complete group messaging protocol. Before implementation, select and document a reviewed group protocol/library, its identity binding, sender authentication, forward secrecy, post-compromise recovery, membership changes, device linking, key backup, and offline delivery behavior.

libsodium provides useful primitives, but primitives alone do not define a secure multi-member messaging protocol. Prefer a mature, reviewed protocol implementation where feasible.

## Metadata and moderation

E2EE means the server cannot silently inspect the content of messages or attachments. Abuse reporting must be user initiated and must explain that the reporter is voluntarily disclosing selected plaintext and relevant context. Moderation can also use membership controls, invite revocation, rate limits, and metadata-based abuse prevention, with privacy reviewed.

## Release gates

1. Authentication and RLS tests pass.
2. Invitation replay, expiry, revocation, and concurrency tests pass.
3. E2EE protocol has a written threat model and test vectors.
4. Membership removal and key rotation tests pass.
5. Attachment encryption and content-type validation tests pass.
6. Secret scanning and dependency scanning pass.
7. Independent security review is completed before real student data is used.
