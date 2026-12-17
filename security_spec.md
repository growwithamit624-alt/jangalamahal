# Security Specification — Jangalmahal Digital Academy Admin & Enquiry System

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is strictly denied (`allow read, write: if false`).
2. **PII Isolation on Enquiries**: `enquiries/{enquiryId}` contains applicant PII (`studentName`, `guardianName`, `mobileNumber`, `whatsappNumber`, `email`, `district`). Public visitors and non-admin users must NEVER be able to `get`, `list`, `update`, or `delete` enquiries.
3. **Strict Public Submission Schema**: Public admission forms may only `create` an enquiry when:
   - Document ID passes `isValidId(enquiryId)`
   - Exact allowlisted fields only (`hasAll` + `hasOnly`)
   - `status == 'New Enquiry'`
   - Internal admin fields (`assignedStaffId`, `assignedStaffName`, `adminNotes`, `followUpDate`) are empty strings on public create
   - `createdAt == request.time` and `updatedAt == request.time`
4. **Verified Admin RBAC**: Access to `/admin` data (`enquiries`, `courses`, `staff`, `activity_logs`) requires `isAdmin()`, defined strictly as verified `email_verified == true` matching the bootstrap administrator OR an active record in `/admins/{request.auth.uid}`.
5. **Immutable Audit Trail**: `activity_logs/{logId}` can only be created by `isAdmin()` with `actorUid == request.auth.uid` and `createdAt == request.time`, and can never be updated or deleted.
6. **Immutability on Updates**: Updating an enquiry must preserve `createdAt == existing().createdAt`, update `updatedAt == request.time`, and validate the full resulting document with `isValidEnquiry(incoming())`.

## 2. Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Shadow Field Injection on Public Create**: `{ ...validEnquiry, isAdmin: true, verified: true }` -> Blocked by `hasOnly(...)`.
2. **Status Shortcutting on Public Create**: `{ ...validEnquiry, status: 'Admission Confirmed' }` -> Blocked by `incoming().status == 'New Enquiry'`.
3. **Staff Pre-Assignment Spoof on Public Create**: `{ ...validEnquiry, assignedStaffId: 'staff_1', adminNotes: 'VIP' }` -> Blocked by empty-internal-fields rule on public create.
4. **Client Timestamp Spoofing**: `{ ...validEnquiry, createdAt: '2020-01-01T00:00:00Z' }` -> Blocked by `incoming().createdAt == request.time`.
5. **Resource Exhaustion (Oversized String)**: `{ ...validEnquiry, message: 'A'.repeat(2000) }` -> Blocked by `data.message.size() <= 1000`.
6. **Document ID Poisoning**: Creating `/enquiries/bad..id$$$` -> Blocked by `isValidId(enquiryId)`.
7. **Public PII Read (`get` / `list`)**: Unauthenticated or non-admin reading `/enquiries` -> Blocked by `isAdmin()`.
8. **Unverified Admin Email Spoof**: User with `email_verified: false` claiming admin email -> Blocked by `request.auth.token.email_verified == true`.
9. **Self-Assigned Admin Escalation**: Non-owner writing `/admins/{theirUid}` -> Blocked by `isBootstrapAdmin()`.
10. **Staff / Course Read Leak**: Unauthenticated user reading `/staff` or `/activity_logs` -> Blocked by `isAdmin()`.
11. **Audit Log Forgery**: Admin writing `/activity_logs/{id}` with `actorUid: 'someone_else'` -> Blocked by `incoming().actorUid == request.auth.uid`.
12. **Audit Log Tampering**: Attempting `update` or `delete` on `/activity_logs/{id}` -> Blocked by `allow update, delete: if false`.
