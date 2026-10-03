# Itinerary migration audit

Audited on 3 October 2026. Checked the original navigation, all 38 published WordPress pages and the inline itinerary data in the RAS group portal. The redesign contains 27 selectable journeys: six day tours, fourteen multi-day routes, two luxury tours, four accessibility samples and one RAS immersion trip. Descriptions are edited summaries; daily activities and the published route order are retained.

| Original itinerary | Source | Redesign route | Schedule |
| --- | --- | --- | --- |
| Akagera in a Day | [Published page](https://hillsometrails.com/index.php/akagera-in-a-day/) | /tours/akagera-in-a-day | Day schedule |
| Gorilla Trekking Day Trip | [Published page](https://hillsometrails.com/index.php/gorilla-trekking-day-trip/) | /tours/gorilla-trekking | Day schedule |
| Kigali Discovery Tour | [Published page](https://hillsometrails.com/index.php/kigali-discovery-tour/) | /tours/kigali-discovery | Day schedule |
| Gorilla Experience – 3 Days | [Published page](https://hillsometrails.com/index.php/gorilla-experience-3-days-2/) | /tours/gorilla-experience | 3 daily entries |
| Gorilla & Wildlife Discovery – 7 Days | [Published page](https://hillsometrails.com/index.php/gorilla-wildlife-discovery-7-days/) | /tours/safari-and-gorillas | 7 daily entries |
| Best of Rwanda – 12 Days (flagship) | [Published page](https://hillsometrails.com/index.php/best-of-rwanda-12-days-flagship-2/) | /tours/best-of-rwanda | 12 daily entries |
| Taste of Rwanda | [Published page](https://hillsometrails.com/index.php/taste-of-rwanda/) | /tours/taste-of-rwanda | Day schedule |
| Kigali Birdwatching Adventure | [Published page](https://hillsometrails.com/index.php/kigali-birdwatching-adventure/) | /tours/kigali-birdwatching | Day schedule |
| Hiking | [Published page](https://hillsometrails.com/index.php/hiking/) | /tours/hiking | Day schedule |
| Gorilla Encounter – 2 Days | [Published page](https://hillsometrails.com/index.php/gorilla-encounter-2-days-2/) | /tours/gorilla-encounter | 2 daily entries |
| Best of Akagera Safari – 3 Days | [Published page](https://hillsometrails.com/index.php/best-of-akagera-safari-3-days-2/) | /tours/best-of-akagera | 3 daily entries |
| Best of Lake Kivu Experience – 3 Days | [Published page](https://hillsometrails.com/index.php/best-of-lake-kivu-experience-3-days/) | /tours/best-of-lake-kivu | 3 daily entries |
| Best of Volcanoes National Park Experience – 4 Days | [Published page](https://hillsometrails.com/index.php/best-of-volcanoes-national-park-experience-4-days-2/) | /tours/best-of-volcanoes | 4 daily entries |
| Nyungwe Adventure – 4 Days | [Published page](https://hillsometrails.com/index.php/nyungwe-adventure-4-days/) | /tours/nyungwe-adventure | 4 daily entries |
| Rwanda Cultural & Heritage – 3 Days | [Published page](https://hillsometrails.com/index.php/rwanda-cultural-heritage-3-days-2/) | /tours/rwanda-cultural-heritage | 3 daily entries |
| Nyungwe Adventure – 3 Days | [Published page](https://hillsometrails.com/index.php/nyungwe-adventure-3-days/) | /tours/nyungwe-adventure-3-days | 3 daily entries |
| Nyungwe Adventure – 5 Days | [Published page](https://hillsometrails.com/index.php/nyungwe-adventure-5-days/) | /tours/nyungwe-adventure-5-days | 5 daily entries |
| Best of Akagera Safari – 4 Days | [Published page](https://hillsometrails.com/index.php/best-of-akagera-safari-4-days/) | /tours/akagera-conservation-safari | 4 daily entries |
| 7 Days Primate, Forest & Lake Experience | [Published page](https://hillsometrails.com/index.php/ras-rwanda-immersion-trip-hillsome-trails/) | /tours/primate-forest-lake | 7 daily entries |
| 6 Days Wildlife Safari & Gorilla Trekking | [Published page](https://hillsometrails.com/index.php/ras-rwanda-immersion-trip-hillsome-trails/) | /tours/wildlife-gorillas-6-days | 6 daily entries |
| Ultra Gorilla Experience – 5 Days | [Published page](https://hillsometrails.com/index.php/ultra-gorilla-experience-5-days/) | /tours/ultra-gorilla-experience | 5 daily entries |
| Ultra Luxury Rwanda – 8 Days | [Published page](https://hillsometrails.com/index.php/ultra-luxury-rwanda-8-days/) | /tours/ultra-luxury-rwanda | 8 daily entries |
| Rwanda Cultural Connection – 4 Days | [Published page](https://hillsometrails.com/index.php/accessibility-sample-tours/) | /tours/accessible-cultural-connection | Sample themes; daily programme to agree |
| Nature & Wildlife Discovery – 5 Days | [Published page](https://hillsometrails.com/index.php/accessibility-sample-tours/) | /tours/accessible-nature-wildlife | Sample themes; daily programme to agree |
| Inclusive Education & Wildlife Awareness Tour – 7 Days | [Published page](https://hillsometrails.com/index.php/accessibility-sample-tours/) | /tours/inclusive-education-wildlife | Sample themes; daily programme to agree |
| Empowerment, Advocacy & Inclusive Tourism Trail – 3 Days | [Published page](https://hillsometrails.com/index.php/accessibility-sample-tours/) | /tours/inclusive-tourism-trail | Sample themes; daily programme to agree |
| RAS Rwanda Immersion Trip | [Published page](https://hillsometrails.com/index.php/ras-rwanda-immersion-trip-hillsome-trails/) | /tours/ras-rwanda-immersion | 6 daily entries |

## Duplicates and incomplete source pages

- `gorilla-experience-4-days` repeats the complete Best of Volcanoes four-day route. Both original paths redirect to `/tours/best-of-volcanoes`; no duplicate product is created.
- The portal's three-day gorilla, Akagera, Lake Kivu and cultural routes repeat existing products with named accommodation variants. Their base routes are already in the catalogue. Lodge choices are confirmed in personal quotations.
- `cultural-day-rwanda` contains only `xxxxx` placeholders. It redirects to a custom enquiry; no itinerary is invented.
- The old site's global form mentions 10-day Best of Rwanda, 9-day highlights and a 6-day Volcanoes/eastern route without standalone published schedules. The six-day safari actually defined in the group portal has been migrated. The other labels remain custom enquiries rather than invented products.
- The two RAS pages are booking/payment interfaces, not two separate trips. The six-day itinerary and its inclusions were extracted from the public inline data. The existing group-code portal stays linked; its booking records, pricing rules, payments and services are not recreated or modified.

## Owner review required for conflicting package content

- **Nyungwe, four days:** the original overview and inclusions were copied from a seven-day Akagera/Volcanoes safari. The actual four-day Nyungwe route is preserved. Its package section requests confirmation of permits, activities, transport, lodges and meals rather than publishing unrelated gorilla permits or six nights as inclusions.
- **Akagera, three days:** the schedule has two park nights, while package text also mentions a Kigali night and four transport days. A published USD 3,300 amount lacks clear occupancy/date context. The redesign uses a personal quote and asks the team to confirm the complete overnight/transfer allocation.
- **Akagera, four days:** the schedule has three park nights, while the copied package says one Kigali night and two park nights. The conservation walk, community visit and optional balloon availability need explicit quotation confirmation.
- **Ultra Luxury Rwanda, eight days:** remove the duplicated Day 5. The source inclusions copy a two-night Volcanoes package and mention a Dian Fossey visit absent from the daily route. The eight-day route is retained; all seven nights, safari activities and any campus visit are quote-dependent.
- **Ultra Gorilla, five days:** no independent inclusion list is published. The complete five-day route is preserved; permits, lodges and transfers are confirmed in the quote.
- **Primate/Forest/Lake, seven days:** six nights are stated, but the named lodge allocation totals only five. Preserve the seven daily activities and request a complete six-night allocation. Tea picking and rope course remain optional.
- **Wildlife/Gorillas, six days:** five nights are stated, but the named lodge allocation totals four. The inclusions also mention a Kigali city visit absent from the six-day route. Ask for the full overnight allocation, Lake Ihema cruise and any city visit to be confirmed.
- Wildlife sightings are not guaranteed. The one-day Akagera page's unsupported percentage claim is not carried over.

## Validation

The catalogue integrity check verifies unique slugs, local image files, source provenance and one entry for every day of each non-sample multi-day route. All four inclusive programmes are explicitly marked samples. TypeScript and the Next.js production build pass. HTTP and browser verification are recorded in the implementation pull request.
