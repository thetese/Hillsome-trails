# Visitor language preferences

English, French and Kinyarwanda are supported for navigation, shared controls, the travel/reservation planner and community enquiry form. Detailed itinerary, destination, community editorial and policy text remains English; a notice explains this on translated views. Translations should receive native-speaker editorial review before expanding to the full catalogue.

The initial response reads Accept-Language, selecting the highest-preference supported language. A valid explicit hillsome_language cookie takes priority. The browser then uses navigator.languages in automatic mode. Unsupported preferences fall back to English. Country selection does not determine language.

The visible language selector updates React context without navigation or remounting the enquiry form. Explicit choices use a first-party SameSite=Lax preference cookie for one year (Secure on HTTPS). Browser preference clears that cookie. No third-party translation service or form data transmission is used for translation. Country labels are bundled from Intl.DisplayNames to avoid server/browser ICU differences; missing localized names use complete English names rather than ISO codes.

Root layout uses request headers and cookies, so public pages render dynamically instead of sharing cached HTML across languages. Images and bundled assets retain their existing caching. Future performance changes must preserve language isolation.

The selected language is included in enquiry handoff messages and validated request payloads, and shown to staff. Legacy payloads default to English. Request storage remains gated pending the separately deferred production database setup.

Verification: language detection/quality ordering/cookie precedence and fallback tests; country label coverage; request validation and stored language; HTTP first-render tests in all three languages; production browser checks for switching, persistence, returning to automatic preference, preserving entered fields, email/WhatsApp language metadata and responsive widths of 320, 390 and 1050 pixels. The temporary browser verification page was removed after checking.
