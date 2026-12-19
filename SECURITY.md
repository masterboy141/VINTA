# Security Policy

## Project status

VINTA is an early development scaffold. The current Phase 1 application is a frontend preview only. It has no production authentication, invitation validation, messaging backend, media pipeline, or end-to-end encryption.

**Do not use this build for confidential, sensitive, or real student conversations.**

## Reporting a vulnerability

Until a private security contact is configured, do not publish exploit details, personal data, access tokens, private keys, or real user content in a public issue. Contact the repository owner through a private channel.

## Security requirements for future phases

- Use established cryptographic libraries and documented protocols; do not design custom cryptography.
- Keep encryption and decryption on clients. The backend stores ciphertext and key envelopes, not plaintext content or group secrets.
- Use authenticated encryption and secure, reviewed group key distribution.
- Rotate group keys after membership changes, and define behavior for removed members and offline devices.
- Encrypt attachments before upload; do not rely on storage access controls as a substitute for encryption.
- Apply database Row Level Security and least-privilege storage policies.
- Keep service-role credentials server-side and out of source control.
- Minimise logs and metadata. Never log message plaintext, secrets, recovery codes, or private keys.
- For user reports, require the reporting user to deliberately submit the specific decrypted content they choose to disclose.
- Run dependency, type, unit, integration, and security testing before any public rollout.
- Obtain independent security review before making production E2EE claims.

## Privacy limitations

End-to-end encryption protects message contents when correctly implemented. It does not automatically hide group membership, message timing, IP/network metadata, device compromise, screenshots, or content voluntarily disclosed by a participant.
