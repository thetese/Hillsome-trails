const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {detectLanguage,languageFromHeader} = require('../lib/i18n/language.ts');
const {translate} = require('../lib/i18n/translate.ts');
const {countries} = require('../lib/countries.ts');
const {countryLabels} = require('../lib/i18n/country-labels.ts');
let checks = 0;
for (const [preferences, expected] of [[['fr-CA','en'],'fr'],[['rw-RW','fr'],'rw'],[['de-DE','fr-FR'],'fr'],[['en-US','fr'],'en'],[['ja-JP'],'en'],[[],'en']]) {assert.equal(detectLanguage(preferences),expected);checks++;}
for (const [header,expected] of [['en;q=0.4,fr;q=0.9','fr'],['fr;q=0,rw;q=0.8','rw'],['fr;q=invalid,en','en'],['fr;q=2,rw;q=1','rw'],['de,fr;q=0.8','fr'],[null,'en']]) {assert.equal(languageFromHeader(header),expected);checks++;}
assert.equal(translate('Country / region','en'),'Country / region');checks++;
assert.equal(translate('Country / region','fr'),'Pays / région');checks++;
assert.equal(translate('Unknown itinerary title','rw'),'Unknown itinerary title');checks++;
assert.equal(translate(' Name ','fr'),' Nom ');checks++;
for (const country of countries) {assert.ok(countryLabels[country.code]?.fr);assert.ok(countryLabels[country.code]?.rw);assert.notEqual(countryLabels[country.code].rw,country.code);}checks++;
console.log(`${checks} language checks passed: detection, weighting, fallback, translation and country labels.`);
const {tours} = require('../lib/tours.ts');
const content = {...require('../lib/i18n/content.json'),...require('../lib/i18n/messages.ts').messages};
let translatedFields = 0;
function checkCopy(value) {
  if (typeof value === 'string') {assert.ok(content[value], `Missing itinerary translation: ${value}`);for(const language of ['fr','rw']) assert.ok(translate(value,language).trim());translatedFields++;}
  else if(Array.isArray(value)) value.forEach(checkCopy);
  else if(value && typeof value==='object') Object.values(value).forEach(checkCopy);
}
for(const tour of tours) for(const field of ['title','description','summary','duration','imageAlt','highlights','inclusions','optional','exclusions','packageNote','itinerary']) checkCopy(tour[field]);
assert.equal(translate('Explore Gorilla Experience','fr'),'Découvrir '+translate('Gorilla Experience','fr'));
assert.equal(translate('Step 2 of 3','fr'),'Étape 2 sur 3');
assert.equal(translate('4 of 8','rw'),'4 muri 8');
assert.equal(translate('Hello Hillsome Trails,','fr'),'Bonjour Hillsome Trails,');
console.log(`${translatedFields} itinerary fields covered in both languages across ${tours.length} journeys.`);
