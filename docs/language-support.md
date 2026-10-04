# Visitor language preferences

English, French and Kinyarwanda are supported for navigation, shared controls, the travel/reservation planner and community enquiry form. Detailed itinerary, destination, community editorial and policy text remains English; a notice explains this on translated views. Translations should receive native-speaker editorial review before expanding to the full catalogue.

The initial response reads Accept-Language, selecting the highest-preference supported language. The browser then uses navigator.languages. Unsupported preferences fall back to English. Country selection does not determine language. The header has no language selector. Legacy explicit-choice cookies are ignored by the server and removed on hydration so visitors always follow their browser settings.

React context updates without remounting the enquiry form. No third-party translation service or form data transmission is used for translation. Country labels are bundled from Intl.DisplayNames; missing localized names use full English names.

Root layout reads request headers, so public pages render dynamically instead of sharing cached HTML across languages. Images and bundled assets retain existing caching.

The detected language is included in enquiry handoff messages and validated request payloads, and shown to staff. Legacy payloads default to English. Request storage remains gated pending the separately deferred production database setup.

Verification: language detection/quality ordering/cookie precedence and fallback tests; country label coverage; request validation and stored language; HTTP first-render tests in all three languages; production browser checks for switching, persistence, returning to automatic preference, preserving entered fields, email/WhatsApp language metadata and responsive widths of 320, 390 and 1050 pixels. The temporary browser verification page was removed after checking.

October 4 update: removed the visible language selector at the owner’s request. Build and request tests cover automatic detection and ignoring a legacy language cookie.
