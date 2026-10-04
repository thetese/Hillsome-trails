# Hillsome Trails page completeness audit

Reviewed 4 October 2026. Baseline production commit: 8ff07cb8ba89fcefe7d914ddc496a5da6f96677e.

## Verdict

The public information and itinerary pages are built and render successfully. The requested embedded booking engine is not fully implemented. The current planner is a three-step message preparation flow, ending in email or WhatsApp; it does not send, store, confirm or charge for a request on the website.

## Evidence

- HTTP checked all 34 public content pages: 200 responses, one main heading, descriptions, valid local image references and valid section anchors.
- Checked 99 distinct internal link targets: no broken targets.
- Opened all 27 itinerary pages in the live browser. Each has a nonempty programme, an inclusions section, three FAQs and a reservation request link. No desktop horizontal overflow was observed.
- The 115 displayed programme entries include day-tour stages and sample themes; they are not 115 separate travel days. Multi-day itinerary integrity was already checked against the migration audit.
- Browser tested required reservation date and invalid-email validation; selected tour and dates reach the review step.
- Browser tested community topic selection and its three-step enquiry flow.
- Browser tested catalogue empty results, reset and collection controls. Reviews autoplay, source links and logos were verified in the preceding review-card update.
- Reviewed responsive CSS: navigation collapse, stacked editorial sections, phone tour cards, single-column planner, touch carousel, mobile booking bar and safe-area padding. This session used a desktop viewport; a real phone viewport/device pass remains outstanding.
- No test enquiry was sent to the owner. No payment or group portal booking was attempted.

## Fixes made during this audit

- Nyungwe and Lake Kivu destination cards now open their dedicated journeys.
- Added sitemap with all 34 public content URLs and robots.txt referencing it; both were previously 404.
- Added a specific About-page description.
- TypeScript and production build passed after these fixes.

## Page status

| Page | Status | Functional scope |
| --- | --- | --- |
| Home | Built | Journey discovery, community link, 12 sourced sliding reviews, source links and planner CTA. |
| Our journeys | Built | 27 tours, search, collection/experience/duration filters, empty state and reset. |
| Discover Rwanda | Built | Five destinations and direct journey links. |
| Our story | Built; owner content review recommended | Company introduction and enquiry CTA. Real team portraits, detailed biographies and credentials have not been supplied. |
| Accessible travel | Built as sample collection | Four sample programmes; individual access arrangements need confirmation. |
| Community & Giving | Built for information and enquiries | Four focus areas and partnership enquiry. Online donation checkout, progress reporting and donation records are absent. |
| Plan your journey | Partial relative to original booking requirement | Validation and message review work. Delivery requires email/WhatsApp outside the site. |
| 404 | Built | Invalid tour returns 404 and a recovery link. |

## All itinerary pages

Each route below returned HTTP 200 and has a browser-verified programme, inclusions section, FAQs and reservation request CTA. Four accessible journeys are explicitly samples; their themes are not fixed daily schedules.

| Route | Programme entries | Status |
| --- | ---: | --- |
| /tours/akagera-in-a-day | 3 | Built; personal quotation/confirmation required |
| /tours/gorilla-trekking | 3 | Built; personal quotation/confirmation required |
| /tours/kigali-discovery | 3 | Built; personal quotation/confirmation required |
| /tours/gorilla-experience | 3 | Built; personal quotation/confirmation required |
| /tours/safari-and-gorillas | 7 | Built; personal quotation/confirmation required |
| /tours/best-of-rwanda | 12 | Built; personal quotation/confirmation required |
| /tours/taste-of-rwanda | 3 | Built; personal quotation/confirmation required |
| /tours/kigali-birdwatching | 3 | Built; personal quotation/confirmation required |
| /tours/hiking | 3 | Built; personal quotation/confirmation required |
| /tours/gorilla-encounter | 2 | Built; personal quotation/confirmation required |
| /tours/best-of-akagera | 3 | Built; personal quotation/confirmation required |
| /tours/best-of-lake-kivu | 3 | Built; personal quotation/confirmation required |
| /tours/best-of-volcanoes | 4 | Built; personal quotation/confirmation required |
| /tours/nyungwe-adventure | 4 | Built; personal quotation/confirmation required |
| /tours/rwanda-cultural-heritage | 3 | Built; personal quotation/confirmation required |
| /tours/nyungwe-adventure-3-days | 3 | Built; personal quotation/confirmation required |
| /tours/nyungwe-adventure-5-days | 5 | Built; personal quotation/confirmation required |
| /tours/akagera-conservation-safari | 4 | Built; personal quotation/confirmation required |
| /tours/primate-forest-lake | 7 | Built; personal quotation/confirmation required |
| /tours/wildlife-gorillas-6-days | 6 | Built; personal quotation/confirmation required |
| /tours/ultra-gorilla-experience | 5 | Built; personal quotation/confirmation required |
| /tours/ultra-luxury-rwanda | 8 | Built; personal quotation/confirmation required |
| /tours/accessible-cultural-connection | 3 | Built; personal quotation/confirmation required |
| /tours/accessible-nature-wildlife | 3 | Built; personal quotation/confirmation required |
| /tours/inclusive-education-wildlife | 3 | Built; personal quotation/confirmation required |
| /tours/inclusive-tourism-trail | 3 | Built; personal quotation/confirmation required |
| /tours/ras-rwanda-immersion | 6 | Built; personal quotation/confirmation required |

## Work still needed for a full booking engine

1. Direct website submission with server validation, spam protection, durable enquiry records and delivery acknowledgements.
2. Staff workflow for enquiries, quotes, availability and reservation status.
3. Confirmed pricing, permit availability, deposits, payment provider, confirmation/cancellation rules and customer booking reference.
4. Owner-approved privacy and booking terms before collecting and retaining guest data or accepting payments.
5. Verified charity recipient and contribution arrangements if online donations are desired.
6. Owner resolution of the package conflicts listed in docs/itinerary-migration.md. Public pages currently disclose personal quotation requirements instead of inventing missing inclusions.
7. Real phone viewport/device verification before calling the entire website launch-ready.

The existing group-code portal remains an external link. Its authentication, records and payments were not tested or recreated in this redesign.

## Completion implementation — 4 October 2026

Added contact, booking guidance, privacy, private request tracking, staff workspace, loading and recovery pages. Improved About and Community content. Implemented direct saved submissions, server validation, duplicate prevention, durable rate limits, private tracking, authorised staff access, quotations, concurrency checks, confirmation prerequisites and audit events. Build and 54 isolated Postgres/API checks pass.

The dedicated production database is not provisioned yet. Therefore direct submissions, online tracking and staff sign-in remain gated; existing email/WhatsApp enquiries work. No production save, payment collection, donation checkout or email delivery is claimed. See docs/booking-backend.md for activation and owner dependencies.

Production verification: all 37 public content pages and the private request-status utility rendered in a 320px iframe viewport (305px usable width after the browser scrollbar), with no document horizontal overflow. This includes all 27 itinerary detail pages. The mobile navigation opened and closed correctly at 390px. Contact details and guidance links were checked on the live production deployment. This verifies phone-width browser layouts, not a physical device. The temporary unlinked viewport audit harness was removed after verification.
