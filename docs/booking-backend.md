# Hillsome Trails enquiry and reservation operations

The repository implements direct travel/community submission, receipts, private tracking, staff authentication, an enquiry inbox, quotations and a controlled reservation lifecycle. Production activation requires a **dedicated Hillsome Trails Supabase project**; do not use Connekt or Ruhondo databases.

## Activation

1. Confirm the organisation and project cost, then create the dedicated project.
2. Apply `database/schema.sql` once. Review security advisors afterward. All customer tables have RLS enabled and public/authenticated roles have no table or function privileges.
3. Generate a 32-byte random secret and keep it stable. Store its SHA-256 hash in the singleton `hillsome_backend_access` row.
4. Deploy `supabase/functions/hillsome-request-store/index.ts` as `hillsome-request-store` with gateway JWT verification disabled. The function implements its own required server secret check, resource/method allowlist and body limit; it is not a public database API. Supabase's service credential stays inside its environment.
5. Configure Vercel's **production-only** `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_REQUESTS_PROXY` (the function URL), and `REQUEST_TOKEN_SECRET`. Redeploy. Alternatively use a server-only `SUPABASE_SERVICE_ROLE_KEY` and omit the proxy URL.
6. Create authorised staff Auth accounts using the owner's chosen addresses and add their UUIDs to `hillsome_staff`. There is no public staff signup or shared/default password. Account creation and owner invitations must be explicitly agreed; no owner email has been sent during development.
7. Verify real production submission, tracking, sign-in, quote creation and logout with designated test records. The successful local tests are not a substitute for testing the real project after activation.

Do not expose the shared secret or service key through `NEXT_PUBLIC_` variables, commit them, or provide them in query strings. Staff sessions use HttpOnly, Secure, SameSite=Strict cookies and a server-side token-hash session record. Disabling a staff record or signing out prevents that session from using the staff APIs, even while an Auth JWT is otherwise valid. Sessions expire after at most one hour; sign in again afterward.

## Visitor flow

- Select a journey or community focus, dates and contact details.
- Validate and review the request. Direct submission becomes available only when configured; the existing email/WhatsApp options remain available.
- Server validation checks journey IDs, real/future dates, ordering, group size, email, consent, field limits and community topics.
- A UUID submission identity plus payload hash prevents duplicate submissions and rejects changed retry payloads. Database locks make retry handling atomic.
- Submission returns a reference and private 256-bit tracking code. The receipt is an acknowledgement, not a booking confirmation.
- Tracking uses a POST body, never URL tokens. It returns only status, public notes, quotation and update timestamps; no contact details, preferences or internal notes.
- Five submissions per keyed connection hash per hour; tracking and sign-in have separate persistent rate limits. A hidden honeypot and same-origin checks add protection.

## Staff workflow

- Inbox pages contain 50 requests with newer/older navigation and server-side status filtering. Search applies to the current page.
- New → reviewing → quoted → confirmed → completed. Cancellation is available before completion. Community enquiries can complete after review and cannot be quoted as a booking.
- Quoted/confirmed states require a positive amount and detailed quotation. A confirmed state additionally requires a travel reservation request, staff-checked availability and recorded customer acceptance of the confirmation steps.
- The quotation should include agreed itinerary, inclusions/exclusions, currency, permit/supplier arrangements, payment/deposit requirements and cancellation/refund terms supplied by the owner. The system does not invent these policies.
- Updates require the original update timestamp. Concurrent/stale edits fail with a conflict instead of overwriting another staff member. An audit event records the actor and status transition.
- Internal notes stay in the staff workspace. Public notes and quotes are visible only with the visitor's reference and private tracking code.

## Boundaries requiring owner input

This is an assisted reservation system. Availability is checked by staff with suppliers; no supplier/permit inventory API is connected. There is no payment or donation collection, automated email notification, or automatic payment reconciliation. Connect the owner's chosen payment/email provider and approve operational terms before enabling those services. Team portraits, detailed biographies, verified charity outcomes and conflicting package inclusions require genuine owner-supplied information.

The original group-code portal remains a separate external service. Its authentication, existing records and payment workflows are not changed by this implementation.

## Verification

`npm run build` followed by `npm test` runs a real Postgres schema in PGlite and a local Supabase HTTP contract fixture. It tests validation, all 27 itinerary identities and local imagery, denied anonymous/authenticated access, the edge proxy's secret/method/resource guards, direct submission, duplicate retries, changed payload conflicts, origin protection, rate limits, private tracking, staff auth, revoked sessions, quotation constraints, confirmation constraints, optimistic concurrency, audit events and the community lifecycle.

The fixture sends no external email, takes no payment and changes no connected project. Verify the deployed database separately once provisioned.

## Departure calendar, deposits and subscriptions

Apply `database/booking-features.sql` after `database/schema.sql` in the **dedicated Hillsome project**, then deploy the updated request-store Edge Function. This migration introduces staff-managed departure capacity, versioned booking terms, immutable deposit transactions and double-opt-in newsletter subscribers. It contains no sample prices or invented capacity.

- Staff publish dates at `/staff/departures`. Confirmed travellers reduce displayed capacity. Database locks prevent confirming more travellers than a published departure accepts. Unpublished dates remain requests; this is not live national-park permit availability.
- On an approved quotation, staff supply a deposit, due date and the actual payment/cancellation terms. Changing a quote or its terms invalidates acceptance. A pending or paid deposit locks the quote and terms. The traveller accepts the current version through their private tracking link; checkout additionally requires staff-confirmed availability.
- Enable deposits only after Hillsome connects its Flutterwave merchant account, configures `FLW_SECRET_KEY`, `FLW_SECRET_HASH` and `HILLSOME_PAYMENTS_ENABLED=true`, and registers `/api/webhooks/flutterwave` as the successful-charge webhook. Start in the provider sandbox. Server-side verification checks transaction reference, amount and currency; redirect parameters alone cannot mark a deposit paid. Repeated verification is idempotent. Refund processing remains with the merchant/provider; no refund schedule is invented.
- Connect a verified Resend sender and a dedicated travel-updates segment using `RESEND_API_KEY`, `NEWSLETTER_FROM` and `NEWSLETTER_SEGMENT_ID`. Confirmation links expire after 48 hours and require a deliberate button click. Tokens are in URL fragments rather than server query logs. Old confirmation links cannot reactivate an unsubscribed address; explicit resubscription issues a fresh nonce. Resend broadcasts must retain its unsubscribe link. Keep provider unsubscribe status authoritative when sending broadcasts; do not export the local subscriber table into a separate mailing tool without reconciling unsubscribes.
- Google review loading requires a server-only `GOOGLE_PLACES_API_KEY` and owner-verified `GOOGLE_HILLSOME_PLACE_ID`, with Places API enabled. Review results are not persisted or cached. Author attribution, supplied profile/photo links, Google branding and provider attribution are displayed. The original Google listing remains available without keys.

Missing provider configuration keeps checkout and online subscriptions disabled and shows honest contact alternatives. Production currently has no connected Hillsome database or these provider credentials. Applying SQL alone is not a live booking launch: configure the dedicated database, staff identities, keys and provider settings, then test the complete deployed flow with the owner.

## Public integrations

`/travel-tools` uses dated Frankfurter reference exchange rates (including RWF), exact kilometre/mile conversion and Celsius/Fahrenheit conversion. Rates are informational and do not create package prices. `/reviews` loads the owner’s existing Tripadvisor/TrustIndex widget from the original website into a sanitized, restricted iframe on request; the source selection follows the owner’s published widget and its cache. `/social` loads the Instagram profile linked by the original site after a visitor chooses to load it, and opens the verified Facebook profile directly because its timeline embed is refused. Platforms may require login or block embeds; direct links remain available. No unverified YouTube/TikTok account or lodge/park partnership is claimed. The association logo links to Hillsome’s public RTTA membership listing.
