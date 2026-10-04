const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {detectLanguage,languageFromHeader,resolveLanguage} = require('../lib/i18n/language.ts');
const {translate} = require('../lib/i18n/translate.ts');
const {countries} = require('../lib/countries.ts');
const {countryLabels} = require('../lib/i18n/country-labels.ts');
let checks = 0;
for (const [preferences, expected] of [[['fr-CA','en'],'fr'],[['rw-RW','fr'],'rw'],[['de-DE','fr-FR'],'fr'],[['en-US','fr'],'en'],[['ja-JP'],'en'],[[],'en']]) {assert.equal(detectLanguage(preferences),expected);checks++;}
for (const [header,expected] of [['en;q=0.4,fr;q=0.9','fr'],['fr;q=0,rw;q=0.8','rw'],['fr;q=invalid,en','en'],['fr;q=2,rw;q=1','rw'],['de,fr;q=0.8','fr'],[null,'en']]) {assert.equal(languageFromHeader(header),expected);checks++;}
assert.deepEqual(resolveLanguage('en','fr'),{language:'en',preference:'en'});checks++;
assert.deepEqual(resolveLanguage('invalid','rw'),{language:'rw',preference:'auto'});checks++;
assert.equal(translate('Country / region','en'),'Country / region');checks++;
assert.equal(translate('Country / region','fr'),'Pays / région');checks++;
assert.equal(translate('Unknown itinerary title','rw'),'Unknown itinerary title');checks++;
assert.equal(translate(' Name ','fr'),' Nom ');checks++;
for (const country of countries) {assert.ok(countryLabels[country.code]?.fr);assert.ok(countryLabels[country.code]?.rw);assert.notEqual(countryLabels[country.code].rw,country.code);}checks++;
console.log(`${checks} language checks passed: detection, weighting, fallback, explicit preference, translation and country labels.`);
