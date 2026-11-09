import { messages } from './messages';
import content from './content.json';
import auditContent from './audit-content.json';
import featuresContent from './features-content.json';
import aboutContent from './about-content.json';
import staysContent from './stays-content.json';
import type { Language } from './language';
const catalogue: Record<string, readonly string[]> = { ...content, ...auditContent, ...featuresContent, ...aboutContent, ...staysContent, ...messages };
export function translate(text: string, language: Language): string {
  if (language === 'en') return text;
  const key = text.trim().replace(/\s+/g, ' ');
  const pair = catalogue[key];
  let translated = pair?.[language === 'fr' ? 0 : 1];
  if (!translated) {
    const explore = key.match(/^Explore (.+)$/);
    const title = key.match(/^(.+) \| Hillsome Trails$/);
    const count = key.match(/^(\d+) of (\d+)$/);
    const step = key.match(/^Step (\d+) of (\d+)$/);
    const slide = key.match(/^Show review slide (\d+)$/);
    const reviewsCount = key.match(/^(\d+) reviews$/);
    const review = key.match(/^Read (.+)’s review on (Google|Tripadvisor) \(opens in a new tab\)$/);
    const more = key.match(/^See more (Google|Tripadvisor) reviews \(opens in a new tab\)$/);
    const date = key.match(/^(\d+) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/);
    if (explore) translated = `${language === 'fr' ? 'Découvrir' : 'Reba'} ${translate(explore[1], language)}`;
    else if (title) translated = `${translate(title[1], language)} | Hillsome Trails`;
    else if (count) translated = `${count[1]} ${language === 'fr' ? 'sur' : 'muri'} ${count[2]}`;
    else if (step) translated = language === 'fr' ? `Étape ${step[1]} sur ${step[2]}` : `Intambwe ${step[1]} muri ${step[2]}`;
    else if (slide) translated = language === 'fr' ? `Afficher la page d’avis ${slide[1]}` : `Reba urupapuro rw’ibitekerezo ${slide[1]}`;
    else if (reviewsCount) translated = language === 'fr' ? `${reviewsCount[1]} avis` : `Ibitekerezo ${reviewsCount[1]}`;
    else if (review) translated = language === 'fr' ? `Lire l’avis de ${review[1]} sur ${review[2]} (nouvel onglet)` : `Soma igitekerezo cya ${review[1]} kuri ${review[2]} (urupapuro rushya)`;
    else if (more) translated = language === 'fr' ? `Plus d’avis ${more[1]} (nouvel onglet)` : `Ibindi bitekerezo kuri ${more[1]} (urupapuro rushya)`;
    else if (date) { const month = ['January','February','March','April','May','June','July','August','September','October','November','December'].indexOf(date[2]); translated = new Intl.DateTimeFormat(language, {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(Number(date[3]),month,Number(date[1])))); }
  }
  return translated ? text.replace(text.trim(), translated) : text;
}
