# Rwanda Hillsome Trails

Next.js App Router redesign by AfriStack Technologies.

## Development

Node.js 22 or newer. Run `npm ci`, then `npm run dev`. Validate with `npm run typecheck` and `npm run build`. Deploy as a standard Next.js project on Vercel or a Node host.

## Implemented

- Responsive editorial homepage, Rwanda discovery and company story pages.
- Complete audited catalogue of 27 journeys: six day tours, fourteen multi-day routes, two luxury tours, four inclusive samples and the RAS immersion trip.
- Combined collection, duration, experience and keyword filters, with reset controls and announced results.
- Twenty-seven statically generated detail pages with 85 daily entries across the multi-day/luxury/group routes, published inclusions, optional activities, FAQs and enquiry/reservation links.
- Dedicated accessible travel page. Its four programmes remain samples; daily schedules and specific access arrangements are agreed individually.
- Grouped planner choices include every catalogue entry. The existing RAS group portal remains linked for group-code bookings.
- Legacy WordPress catalogue/detail URL redirects, including the duplicate four-day gorilla route.
- Image-led Rwanda discovery and Community & Giving pages. Seeds of Love focus areas are based on the original Community Impact page; no impact figures or donation checkout are claimed.
- Embedded three-step enquiry/reservation planner with selected-tour previews, traveller controls, interests, date validation, editable review, copy and email/WhatsApp handoff.
- A separate community enquiry path with programme area, organisation and proposal fields; no travel booking fields.
- Optimized local imagery, self-hosted fonts through next/font, mobile navigation and keyboard focus support.

## Booking scope

The planner prepares a message for the visitor to send in their email/WhatsApp app. It does not persist enquiries, submit them automatically, confirm availability or collect payments. It never displays a false booking confirmation. Direct submissions, a staff dashboard, transactional messages, confirmed inventory, payments and donations are the next backend phase and require agreed providers.

Tour content is paraphrased from the original published pages and the public inline itinerary data in its group portal. See [the itinerary migration audit](docs/itinerary-migration.md) for the complete source mapping, excluded placeholders, duplicate routes and source inconsistencies requiring owner review. Quotation-dependent package details are not silently filled in. No prices, capacity or impact metrics have been invented. Community descriptions are based on https://hillsometrails.com/index.php/community-impact/. Imagery was retrieved from hillsometrails.com for the owner's redesign; the original brand SVG is retained.

## Enquiry operations

See [booking-backend.md](docs/booking-backend.md) for the database, staff setup, private tracking and quotation workflow. Run `npm run build` then `npm test` for the Postgres and API verification suite. Production submission is enabled only when server configuration is complete.

Additional implemented features: a staff-published departure calendar with database capacity checks; versioned quote/terms acceptance and Flutterwave deposit verification; double-opt-in Resend newsletter preferences; optional current Google Places reviews; the original Tripadvisor widget; verified Facebook/Instagram profile embeds and RTTA membership attribution; currency and unit converters. See `docs/booking-backend.md` for activation requirements. Package rates are deliberately not populated. Credentials and the dedicated database are still required for live bookings, deposits and subscriptions.
