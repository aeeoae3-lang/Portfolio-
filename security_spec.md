# Security Specification for AgriNex Firestore

## 1. Data Invariants
1. **Public Read / Owner-Restricted Write**: Crop profiles, pest identification, plant disease guides, and farming tips are publicly readable by all farmers, students, and agronomists, but mutations (`create`, `update`, `delete`) require authenticated verification matching the admin whitelist (`/admins/$(request.auth.uid)`) or the designated primary owner.
2. **User Profiles**: Users can only read and write their own profile document (`/users/$(request.auth.uid)`). Authenticated non-owners may only select from `['farmer', 'student', 'researcher']` and cannot elevate their own role to `'owner'` or write into `/admins/`.
3. **Private User Workspaces (`/farmRecords`, `/soilReports`, `/studentRecords`, `/researchNotes`)**: Strictly isolated to the owning user (`userId == request.auth.uid`). Verified email required on writes; `userId` and `createdAt` are immutable after creation, and `list` queries explicitly enforce `resource.data.userId == request.auth.uid`.
4. **Idempotence & Strict Schema**: All document IDs must conform to `^[a-zA-Z0-9_\-]+$` and length <= 128 characters.
5. **Field Immutability**: `id`, `userId`, and `createdAt` must remain immutable once created.

## 2. Dirty Dozen Security Attack Payloads
1. **Ghost Field Injection**: Adding `isAdmin: true` inside a `/crops/{cropId}` or `/farmRecords/{recordId}` write. (Blocked by `hasOnly()` allowed keys check).
2. **Unauthenticated Write**: Guest trying to `create` or `delete` a crop, soil report, or farm record. (Blocked by `isAdmin()` / `isVerifiedUser()`).
3. **Identity Spoofing**: User A attempting to create a `SoilReport` or `ResearchNote` with `userId` set to User B's UID. (Blocked by `data.userId == request.auth.uid`).
4. **Path Variable ID Poisoning**: Using a 10KB string with special characters for `{cropId}`, `{recordId}`, `{reportId}`, or `{noteId}`. (Blocked by `isValidId()`).
5. **PII / Private Record Scraping**: Attempting an unfiltered `list` query on `/users`, `/farmRecords`, `/soilReports`, `/studentRecords`, or `/researchNotes`. (Blocked by `resource.data.userId == request.auth.uid`).
6. **Cross-User Profile / Record Hijacking**: User A updating or deleting User B's `/users/UserB` or `/soilReports/{reportId}`. (Blocked by UID matching on `existing().userId`).
7. **Privilege Escalation**: Non-owner setting `role: "owner"` on `/users/{uid}` or writing `/admins/`. (Blocked: self-assigned role allowlist restricted to `['farmer', 'student', 'researcher']` and `/admins` write denied).
8. **Out-of-Bounds Numeric Poisoning**: Submitting soil `ph: 45` or `quiz scorePct: 999`. (Blocked by numeric range checks `0 <= ph <= 14`, `0 <= scorePct <= 100`).
9. **Array / Tag Flooding**: Submitting 500 tags on a `ResearchNote`. (Blocked by `.size() <= 15` and element type/length guards).
10. **Type Confusion**: Passing a boolean or array into `scientificName`, `plotName`, or `amountInr`. (Blocked by strict `is string` / `is number` validation helpers).
11. **Enum Tampering**: Setting `recordType: "admin_override"` or `severity: "ExtremeDanger"`. (Blocked by explicit `in [...]` enum checks).
12. **Orphaned Writes**: Creating a `/crops/{cropId}/photos/{photoId}` subdocument with non-existent parent ID. (Blocked by relational `exists()`).
