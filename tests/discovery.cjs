const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module,file) => module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {destinations,services,destinationFor} = require('../lib/discovery.ts');
const {tours} = require('../lib/tours.ts');
const copy = {...require('../lib/i18n/content.json'),...require('../lib/i18n/messages.ts').messages};
const {translate} = require('../lib/i18n/translate.ts');
let checked = 0;
function checkTranslation(text) {assert.ok(copy[text],`Missing translation: ${text}`);for(const language of ['fr','rw']) assert.ok(translate(text,language).trim());checked++;}
assert.equal(new Set(destinations.map(item=>item.slug)).size,destinations.length);
assert.equal(new Set(services.map(item=>item.id)).size,services.length);
assert.equal(destinationFor('unknown-destination'),undefined);
for(const slug of ['akagera','lake-kivu','volcanoes','nyungwe','culture','kigali']) assert.ok(destinationFor(slug));
for(const item of destinations) {
  for(const field of ['summary','intro','planning','subtitle','tag','imageAlt']) checkTranslation(item[field]);
  assert.ok(fs.existsSync(`public/images/${item.image}`));
  assert.ok(item.experiences.length>=3);
  assert.ok(item.tourSlugs.length>=3);
  assert.equal(new Set(item.tourSlugs).size,item.tourSlugs.length);
  for(const slug of item.tourSlugs) assert.ok(tours.some(tour=>tour.slug===slug),`Broken related journey ${slug}`);
  for(const experience of item.experiences){checkTranslation(experience.title);checkTranslation(experience.text);}
  assert.equal(new URL(item.source).hostname,'visitrwanda.com');
}
for(const item of services) {
  for(const field of ['title','summary','details','link']) checkTranslation(item[field]);
  item.highlights.forEach(checkTranslation);
  assert.ok(fs.existsSync(`app${item.href}/page.tsx`) || (item.href.startsWith('/rwanda/') && destinationFor(item.href.slice('/rwanda/'.length))),`Broken service destination ${item.href}`);
}
console.log(`${checked} service and destination copy fields covered in both languages; all six guides, images, service links and related journeys validated.`);
