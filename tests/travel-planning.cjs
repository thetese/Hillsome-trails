const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {calculateParkFees,feeHint,practical,tourPlaces}=require('../lib/travel.ts');
const {tours}=require('../lib/tours.ts');
const {travelArticles,travelFAQs}=require('../lib/travel-guide.ts');
const {translate}=require('../lib/i18n/translate.ts');
const copy={...require('../lib/i18n/content.json'),...require('../lib/i18n/audit-content.json'),...require('../lib/i18n/messages.ts').messages};
const base={travellers:1,gorilla:0,akagera:0,nyungwe:false,chimpanzee:false,canopy:false};
let checks=0;
for(const [input,expected] of [[base,0],[{...base,travellers:2,gorilla:1},3000],[{...base,chimpanzee:true},250],[{...base,nyungwe:true,chimpanzee:true},250],[{...base,canopy:true},180],[{...base,chimpanzee:true,canopy:true},330],[{...base,travellers:2,chimpanzee:true,canopy:true},580],[{...base,travellers:3,canopy:true},420],[{...base,travellers:2,gorilla:2,akagera:1,chimpanzee:true,canopy:true},6780],[{...base,travellers:50,akagera:3},15000]]){assert.equal(calculateParkFees(input),expected);checks++;}
function localized(value){assert.ok(copy[value],`Missing translation: ${value}`);for(const lang of ['fr','rw'])assert.equal(translate(value,lang),copy[value][lang==='fr'?0:1]);checks++;}
for(const data of Object.values(practical))for(const k of ['pace','terrain','timing','packing'])if(data[k])localized(data[k]);
for(const article of travelArticles){localized(article.title);localized(article.summary);for(const section of article.sections){localized(section.title);localized(section.text);}assert.ok(practical[article.destination]);}
for(const faq of travelFAQs){localized(faq.question);localized(faq.answer);}
for(const tour of tours){const places=tourPlaces(tour);assert.ok(places.length);places.forEach(p=>assert.ok(practical[p]));const hint=feeHint(tour);localized(hint.label);localized(hint.detail);}
for(const file of ['claude.webp','joana.webp'])assert.ok(fs.statSync(`public/images/${file}`).size>1000);
assert.ok(fs.readFileSync('app/globals.css','utf8').includes('@media print'));
assert.ok(fs.readFileSync('app/tours/[slug]/page.tsx','utf8').includes('TouristTrip'));
console.log(`${checks} travel planning checks passed: park-fee calculations, all 27 preparation profiles and bilingual guides/FAQs.`);
