# Cyber Shield Security Specification

## 1. Data Invariants
1. User profiles (`/users/{userId}`) and all nested collections (`scans`, `incidents`, `progress`) are strictly isolated to the authenticated owner (`request.auth.uid == userId`).
2. `ownerId` and `createdAt` are immutable after document creation.
3. Timestamps (`createdAt`, `updatedAt`) must equal server `request.time`.
4. All string and list fields have strict upper bounds to prevent resource exhaustion.
5. `spamReports` documents contain no reporter PII (no email, name, or personal phone). Reads are limited to `status == 'published'`, creates require a verified authenticated user matching `reporterId`, and deletes are restricted to the original reporter.
6. No passwords, OTPs, PINs, or banking credentials are stored anywhere in Firestore or sent to the backend.
7. URL analysis backend enforces SSRF protection (blocks private, loopback, link-local, and metadata IP ranges, enforces `http:`/`https:` schemes only, never blindly follows redirects).

## 2. Dirty Dozen Negative Test Payloads
1. Cross-user profile read (`GET /users/victimUid` as `attackerUid`) -> DENIED
2. Profile creation with spoofed `ownerId` (`ownerId: 'victimUid'`) -> DENIED
3. Shadow field injection on profile update (`{ isAdmin: true }`) -> DENIED
4. Invalid language enum on profile (`{ language: 'xx' }`) -> DENIED
5. Oversized URL scan (`url` length > 2048) -> DENIED
6. Unverified email user writing a scan (`email_verified: false`) -> DENIED
7. Client-forged `createdAt` timestamp on scan create -> DENIED
8. Cross-user scan deletion (`DELETE /users/victimUid/scans/scan1`) -> DENIED
9. Incident draft updating immutable `ownerId` or `incidentType` -> DENIED
10. Spam report with malformed phone number (`normalizedPhone: 'abc'`) -> DENIED
11. Spam report with non-published status (`status: 'verified'`) -> DENIED
12. Spam report deletion by non-owner (`reporterId != request.auth.uid`) -> DENIED
