# Rwanda Hillsome Trails

Next.js App Router redesign by AfriStack Technologies.

## Development

Node.js 22 or newer. Run `npm ci`, then `npm run dev`. Validate with `npm run typecheck` and `npm run build`. Deploy as a standard Next.js project on Vercel or a Node host.

## Implemented

- Responsive editorial homepage, Rwanda discovery and company story pages.
- Searchable tour catalogue with combined duration and experience filters, clear/reset controls and announced results.
- Six statically generated tour pages with metadata, illustrated itinerary timelines, practical FAQs, desktop booking panels and a mobile planning bar.
- Image-led Rwanda discovery and Community & Giving pages. Seeds of Love focus areas are based on the original Community Impact page; no impact figures or donation checkout are claimed.
- Embedded three-step enquiry/reservation planner with selected-tour previews, traveller controls, interests, date validation, editable review, copy and email/WhatsApp handoff.
- A separate community enquiry path with programme area, organisation and proposal fields; no travel booking fields.
- Optimized local imagery, self-hosted fonts through next/font, mobile navigation and keyboard focus support.

## Booking scope

The planner prepares a message for the visitor to send in their email/WhatsApp app. It does not persist enquiries, submit them automatically, confirm availability or collect payments. It never displays a false booking confirmation. Direct submissions, a staff dashboard, transactional messages, confirmed inventory, payments and donations are the next backend phase and require agreed providers.

Tour outlines are starting content derived from the existing site and need the owner's final approval. No prices, capacity or impact metrics have been invented. Community programme descriptions are based on https://hillsometrails.com/index.php/community-impact/. Existing imagery was retrieved from hillsometrails.com for the owner's redesign. The original brand SVG is retained and used in the header.
