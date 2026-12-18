# Security Specification — Chapel Hill Art Cyber Cafe & Gaming

## 1. Data Invariants
1. **Zero PII in Public Collections**:
   - `/reviews/{reviewId}` contains only public display fields (`name`, `location`, `service`, `category`, `rating`, `quote`, `createdAt`).
   - `/tournament_registrations/{registrationId}` contains only public competitor fields (`tournamentId`, `tournamentTitle`, `playerName`, `gamertag`, `area`, `createdAt`). Phone numbers and emails are strictly forbidden by `hasOnly(...)`.
2. **Private Booking PII Isolation**:
   - `/bookings/{bookingId}` stores customer contact details (`customerName`, `contactChannel`, `serviceRequested`, `preferredDate`, `sessionDetails`, `notes`, `status`, `createdAt`).
   - Public visitors may ONLY `create` a new booking with initial `status == 'pending'`; `get`, `list`, `update`, and `delete` are strictly restricted to verified shop admin (`isAdmin()`).
3. **Strict Document IDs**: Every document ID (`reviewId`, `bookingId`, `registrationId`) matches `^[a-zA-Z0-9_-]+$` and `<= 128` characters.
4. **Server Timestamp Integrity**: `createdAt` must equal `request.time`; client-forged timestamps are rejected.
5. **Bounded List Queries**: Public list queries on `/reviews` and `/tournament_registrations` must specify `limit <= 50`.
6. **Immutable Public Entries**: `update` is denied (`false`) on `/reviews` and `/tournament_registrations`; `delete` is restricted to verified admin (`request.auth.token.email == 'muhatiaregina68@gmail.com' && request.auth.token.email_verified == true`).

## 2. Adversarial Payloads Covered ("Dirty Dozen")
1. **Shadow/Ghost Field Injection**: `{ ..., isAdmin: true }` -> rejected by `data.keys().hasOnly(...)`.
2. **PII Leak into Public Collections**: Adding `email` or `phone` to `/reviews` or `/tournament_registrations` -> rejected by `data.keys().hasOnly(...)`.
3. **Unauthenticated Booking Scrape**: `get` or `list` on `/bookings` by unauthenticated or non-admin user -> rejected by `allow get, list: if isAdmin();`.
4. **Status Shortcutting on Booking Create**: Creating a booking with `status: 'confirmed'` -> rejected by `data.status == 'pending'`.
5. **Invalid Date Format in Booking**: `preferredDate: "tomorrow"` -> rejected by regex `^\\d{4}-\\d{2}-\\d{2}$`.
6. **Oversized String / Resource Poisoning**: Exceeding max lengths (`quote > 600`, `notes > 500`, `gamertag > 40`) -> rejected by `.size()` bounds.
7. **Invalid Path ID**: Path ID containing `/` or >128 chars -> rejected by `isValidId(...)`.
8. **Rating Out of Range / Wrong Type**: `rating: 6` or `rating: "5"` -> rejected by `is int && >= 1 && <= 5`.
9. **Spoofed Timestamp**: Client timestamp in past/future instead of `serverTimestamp()` -> rejected by `createdAt == request.time`.
10. **Unauthenticated Update on Reviews or Roster**: Any `update` to `/reviews` or `/tournament_registrations` -> rejected by `allow update: if false;`.
11. **Unverified Admin Access**: Email matching admin without `email_verified == true` -> rejected by `isAdmin()`.
12. **Unbounded Collection Scrape**: Listing `/reviews` or `/tournament_registrations` without `limit <= 50` -> rejected by `request.query.limit <= 50`.
