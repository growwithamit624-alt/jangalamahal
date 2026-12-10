# Security Specification — Jangalmahal Digital Academy Firestore Rules

## 1. Data Invariants
1. **Default Deny**: All unmatched paths are strictly denied (`allow read, write: if false`).
2. **PII Isolation on Enquiries**: `enquiries/{enquiryId}` contains student and guardian PII (`studentName`, `guardianName`, `mobileNumber`, `email`). Public visitors and non-admin signed-in users must NEVER be able to `get`, `list`, `update`, or `delete` enquiries.
3. **Strict Public Submission Schema**: Public admission enquiries may only be created with exact allowlisted keys (`hasAll` + `hasOnly`), bounded string sizes, valid mobile/email patterns, valid course enum, initial `status == 'new'`, valid `isValidId(enquiryId)`, and exact server timestamp (`createdAt == request.time`).
4. **Immutable Enquiry Content & Admin Workflow**: Only verified admins (`isAdmin()`) can read, list, delete, or update enquiry `status`. Updates must preserve all submitted applicant fields and `createdAt`, and terminal status `'closed'` cannot be modified unless overridden by an admin action explicitly scoped to `['status']`.
5. **Admin Roster Hardening**: `admins/{adminId}` can only be modified by the verified bootstrapped owner (`growwithamit624@gmail.com` with `email_verified == true`), preventing self-assigned privilege escalation.

## 2. Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Shadow Field Injection on Create**: `{ ...validEnquiry, isAdmin: true, verified: true }` -> Blocked by `hasOnly(...)`.
2. **Status Shortcutting on Create**: `{ ...validEnquiry, status: 'enrolled' }` -> Blocked by `incoming().status == 'new'`.
3. **Client Timestamp Spoofing**: `{ ...validEnquiry, createdAt: '2020-01-01T00:00:00Z' }` -> Blocked by `incoming().createdAt == request.time`.
4. **Resource Exhaustion (1MB String)**: `{ ...validEnquiry, message: 'A'.repeat(5000) }` -> Blocked by `data.message.size() <= 1000`.
5. **Document ID Poisoning**: Creating at `/enquiries/bad..id$$$long` -> Blocked by `isValidId(enquiryId)`.
6. **Invalid Course Injection**: `{ ...validEnquiry, courseInterested: 'Fake Course' }` -> Blocked by enum allowlist.
7. **Invalid Mobile Format**: `{ ...validEnquiry, mobileNumber: 'abc' }` -> Blocked by regex and length guard.
8. **Public PII Read (`get`)**: Unauthenticated or non-admin reading `/enquiries/enq_001` -> Blocked by `isAdmin()`.
9. **Public PII Scrape (`list`)**: Unauthenticated or non-admin querying `/enquiries` -> Blocked by `isAdmin()`.
10. **Unverified Admin Email Spoof**: User with email `growwithamit624@gmail.com` and `email_verified: false` reading `/enquiries` -> Blocked by `request.auth.token.email_verified == true`.
11. **Self-Assigned Admin Escalation**: Regular signed-in user writing `/admins/{theirUid}` with `{ role: 'admin' }` -> Blocked by `isBootstrapAdmin()`.
12. **Immutable Field Tampering on Update**: Admin or user updating `studentName` or `createdAt` on an enquiry -> Blocked by `affectedKeys().hasOnly(['status'])` and `incoming().createdAt == existing().createdAt`.
