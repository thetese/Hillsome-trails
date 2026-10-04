// Real Postgres (PGlite) plus a local Supabase HTTP contract fixture.
// Does not contact the owner, send email, or modify an external database.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { randomUUID, createHash } = require('node:crypto');
const { PGlite } = require('@electric-sql/pglite');
const ts = require('typescript');
const vm = require('node:vm');
let edgeHandler;
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 } }).outputText, file);
const { validateRequest } = require('../lib/request-validation.ts');
const { tours } = require('../lib/tours.ts');
const hash = s => createHash('sha256').update(s).digest('hex');
const staffId = '10000000-0000-4000-8000-000000000001';
const travel = { kind: 'travel', mode: 'reservation', tour: 'gorilla-trekking', start: '2027-03-04', end: '2027-03-05', guests: 2, name: 'Local test visitor', email: 'local-test@example.com', phone: '', country: 'RW', language: 'fr', preferences: 'Local verification only', organisation: '', focus: 'general', interests: ['Primates'], consent: true };
const signature = {
  hillsome_rate_limit: ['text','integer','integer'],
  hillsome_submit_request: ['uuid','text','text','text','jsonb','text'],
  hillsome_update_request: ['uuid','uuid','timestamptz','text','text','text','numeric','text','text','boolean','boolean'],
};
let db, fixture, app; let checks = 0;
function pass() { checks++; }
async function main() {
  for (const changed of [{ language: 'de' },{ language: 123 },{ consent: false },{ country: 'ZZ' },{ country: 'Rwanda' },{ country: 123 },{ email: 'invalid' },{ guests: 0 },{ guests: 1.5 },{ guests: 51 },{ start: '2020-01-01' },{ start: '' },{ end: '2027-03-03' },{ tour: 'unknown' },{ interests: ['unknown'] },{ start: '2027-02-30' }]) { assert.throws(() => validateRequest({ ...travel, ...changed }, tours.map(t => t.slug), '2026-10-04')); pass(); }
  assert.equal(validateRequest(travel, tours.map(t => t.slug), '2026-10-04').mode, 'reservation'); pass();
  assert.equal(validateRequest({ ...travel, country: undefined }, tours.map(t => t.slug), '2026-10-04').country, ''); pass();
  assert.equal(validateRequest({ ...travel, country: 'ke' }, tours.map(t => t.slug), '2026-10-04').country, 'KE'); pass();
  assert.equal(validateRequest({ ...travel, mode: 'enquiry', country: '' }, tours.map(t => t.slug), '2026-10-04').country, ''); pass();
  assert.equal(validateRequest({ ...travel, kind: 'community', focus: 'education', country: 'GB' }, tours.map(t => t.slug), '2026-10-04').country, 'GB'); pass();
  assert.equal(validateRequest({ ...travel, language: undefined }, tours.map(t => t.slug), '2026-10-04').language, 'en'); pass();
  assert.equal(validateRequest({ ...travel, kind: 'community', language: 'rw' }, tours.map(t => t.slug), '2026-10-04').language, 'rw'); pass();
  assert.equal(tours.length, 27); assert.equal(new Set(tours.map(t => t.slug)).size, 27);
  for (const tour of tours) { assert.ok(fs.existsSync(`public/images/${tour.image}`)); assert.ok(tour.itinerary.length); if (!tour.sample && tour.days > 1) assert.equal(tour.itinerary.length, tour.days); } pass();
  db = new PGlite();
  await db.exec('create schema auth; create table auth.users(id uuid primary key); create role anon; create role authenticated; create role service_role bypassrls; grant usage on schema public to service_role;');
  await db.exec(fs.readFileSync('database/schema.sql', 'utf8'));
  await db.query('insert into auth.users(id) values ($1)', [staffId]);
  await db.query('insert into hillsome_staff(user_id) values ($1)', [staffId]);
  for (const role of ['anon','authenticated']) {
    await db.exec(`set role ${role}`);
    for (const table of ['hillsome_requests','hillsome_staff','hillsome_staff_sessions','hillsome_request_events','hillsome_backend_access']) { await assert.rejects(() => db.query(`select * from ${table}`)); pass(); }
    await assert.rejects(() => db.query('select hillsome_rate_limit($1,5,3600)', ['a'.repeat(64)])); pass();
    await db.exec('reset role');
  }
  fixture = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://fixture'); let body = ''; for await (const chunk of req) body += chunk;
    const json = body ? JSON.parse(body) : {};
    const reply = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(status === 204 ? '' : JSON.stringify(data)); };
    try {
      if (url.pathname === '/functions/v1/hillsome-request-store') { const r = await edgeHandler(new Request('http://fixture'+req.url, { method:req.method, headers:req.headers, body })); res.writeHead(r.status, {'Content-Type':'application/json'});res.end(await r.text());return; }
      if (req.headers.apikey !== 'local-service-fixture') return reply(401, {});
      if (url.pathname === '/auth/v1/token') return json.email === 'staff@example.com' && json.password === 'local-fixture-password' ? reply(200, { access_token: 'local-staff-access-token', expires_in: 3600 }) : reply(400, {});
      if (url.pathname === '/auth/v1/user') return req.headers.authorization === 'Bearer local-staff-access-token' ? reply(200, { id: staffId, email: 'staff@example.com' }) : reply(401, {});
      if (url.pathname === '/auth/v1/logout') return reply(204);
      if (url.pathname.startsWith('/rest/v1/rpc/')) {
        const name = url.pathname.split('/').pop(), types = signature[name];
        assert.ok(types); const values = Object.values(json).map(v => v && typeof v === 'object' ? JSON.stringify(v) : v);
        const result = await db.query(`select public.${name}(${types.map((t,i) => `$${i+1}::${t}`).join(',')}) as result`, values);
        return reply(200, result.rows[0].result);
      }
      const table = url.pathname.split('/').pop();
      if (!['hillsome_staff','hillsome_staff_sessions','hillsome_requests','hillsome_backend_access'].includes(table)) return reply(404, {});
      if (req.method === 'POST' && table === 'hillsome_staff_sessions') {
        await db.query('insert into hillsome_staff_sessions(token_hash,user_id,expires_at) values($1,$2,$3) on conflict(token_hash) do update set expires_at=excluded.expires_at', [json.token_hash,json.user_id,json.expires_at]); return reply(204);
      }
      let clauses = [], values = [];
      for (const [key, value] of url.searchParams) {
        if (['select','order','limit','offset'].includes(key)) continue;
        assert.ok(['reference','tracking_hash','status','user_id','enabled','token_hash','expires_at'].includes(key));
        const dot = value.indexOf('.'), op = value.slice(0,dot); assert.ok(['eq','gt'].includes(op)); values.push(value.slice(dot+1)); clauses.push(`${key} ${op === 'eq' ? '=' : '>'} $${values.length}`);
      }
      const where = clauses.length ? ' where '+clauses.join(' and ') : '';
      if (req.method === 'DELETE') { await db.query(`delete from ${table}${where}`, values); return reply(204); }
      const select = url.searchParams.get('select') || '*'; assert.match(select, /^[\w,*]+$/);
      const extra = table === 'hillsome_requests' ? ` order by created_at desc,id desc limit ${Math.min(51,Number(url.searchParams.get('limit'))||51)} offset ${Number(url.searchParams.get('offset'))||0}` : '';
      const result = await db.query(`select row_to_json(r) as data from (select ${select} from ${table}${where}${extra}) r`, values);
      reply(200, result.rows.map(r => r.data));
    } catch (error) { reply(400, { code: error.code || 'fixture', message: error.message }); }
  });
  fixture.listen(0, '127.0.0.1'); await once(fixture,'listening');
  const fixturePort = fixture.address().port;
  await db.query('insert into hillsome_backend_access(secret_hash) values($1)', [hash('local-test-only-secret-'.repeat(3))]);
  const edgeSource = ts.transpileModule(fs.readFileSync('supabase/functions/hillsome-request-store/index.ts','utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(edgeSource, { exports: {}, Deno: { env: { get: name => name === 'SUPABASE_URL' ? `http://127.0.0.1:${fixturePort}` : 'local-service-fixture' }, serve: handler => edgeHandler = handler }, crypto: require('node:crypto').webcrypto, TextEncoder, fetch, Response, Request, Uint8Array });
  assert.equal((await edgeHandler(new Request('http://fixture', { method:'POST', headers:{'x-hillsome-key':'wrong'} }))).status,401); pass();
  assert.equal((await edgeHandler(new Request('http://fixture', { method:'POST', headers:{'x-hillsome-key':'local-test-only-secret-'.repeat(3)}, body:JSON.stringify({path:'auth/users',method:'GET'}) }))).status,403); pass();
  app = spawn(process.execPath, ['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3199'], { stdio: ['ignore','pipe','pipe'], env: { ...process.env, SUPABASE_URL: `http://127.0.0.1:${fixturePort}`, SUPABASE_SERVICE_ROLE_KEY: 'local-service-fixture', SUPABASE_REQUESTS_PROXY: `http://127.0.0.1:${fixturePort}/functions/v1/hillsome-request-store`, REQUEST_TOKEN_SECRET: 'local-test-only-secret-'.repeat(3) } });
  let startup = ''; app.stdout.on('data',b => startup += b); app.stderr.on('data',b => startup += b);
  for (let i=0;i<60 && !startup.includes('Ready');i++) await new Promise(resolve=>setTimeout(resolve,100));
  assert.ok(startup.includes('Ready'),startup);
  const base='http://127.0.0.1:3199';
  for (const [headers, expected, label] of [[{'accept-language':'fr-CA, en;q=0.8'},'fr','Date de départ'],[{'accept-language':'rw-RW, fr;q=0.5'},'rw','Itariki yo gutangira'],[{'accept-language':'fr',cookie:'hillsome_language=en'},'fr','Date de départ']]) {
    const response = await fetch(base+'/plan', {headers}); const html = await response.text();
    assert.equal(response.status,200); assert.match(html,new RegExp('<html[^>]*lang="'+expected+'"')); assert.ok(html.includes(label)); pass();
  }
  async function send(path, body, cookie, method='POST', origin=base, ip='127.0.0.1') {
    const response=await fetch(base+path,{method,headers:{origin,'Content-Type':'application/json','x-vercel-forwarded-for':ip,...(cookie?{cookie}:{})},...(method==='GET'?{}:{body:JSON.stringify(body)})});
    const data=await response.json(); return {response,data};
  }
  const submissionId=randomUUID(), body={submissionId,draft:travel};
  let result=await send('/api/requests',body); assert.equal(result.response.status,201,JSON.stringify(result.data)); const receipt=result.data; pass();
  assert.equal((await db.query('select payload from hillsome_requests where id=$1',[submissionId])).rows[0].payload.country,'RW'); pass();
  result=await send('/api/requests',body); assert.equal(result.data.trackingCode,receipt.trackingCode); assert.equal((await db.query('select count(*)::int as n from hillsome_requests')).rows[0].n,1); pass();
  result=await send('/api/requests',{...body,draft:{...travel,guests:3}}); assert.equal(result.response.status,409); pass();
  result=await send('/api/requests',body,null,'POST','https://other-site.example'); assert.equal(result.response.status,403); pass();
  result=await send('/api/requests',{...body,website:'spam'}); assert.equal(result.response.status,400); pass();
  result=await send('/api/requests',{submissionId:randomUUID(),draft:{...travel,email:'invalid'}}); assert.equal(result.response.status,400); pass();
  result=await send('/api/requests/track',{reference:receipt.reference,code:'f'.repeat(64)}); assert.equal(result.response.status,404); pass();
  result=await send('/api/requests/track',{reference:receipt.reference,code:receipt.trackingCode}); assert.equal(result.data.status,'new'); assert.equal(result.data.payload,undefined); assert.equal(result.data.internal_note,undefined); pass();
  result=await send('/api/staff/requests',{},null,'GET'); assert.equal(result.response.status,401); pass();
  result=await send('/api/staff/session',{email:'staff@example.com',password:'wrong'}); assert.equal(result.response.status,401); pass();
  result=await send('/api/staff/session',{email:'staff@example.com',password:'local-fixture-password'}); assert.equal(result.response.status,200); const cookie=result.response.headers.get('set-cookie').split(';')[0]; assert.match(result.response.headers.get('set-cookie'),/HttpOnly/i); pass();
  async function row(){const r=await send('/api/staff/requests',{},cookie,'GET'); assert.equal(r.response.status,200);return r.data.rows.find(r=>r.id===submissionId);}
  let selected=await row(); assert.equal(selected.payload.country,'RW'); assert.equal(selected.payload.language,'fr'); pass();
  result=await send('/api/staff/requests',{...selected,status:'confirmed'},cookie,'PATCH'); assert.equal(result.response.status,400); pass();
  result=await send('/api/staff/requests',{...selected,status:'reviewing'},cookie,'PATCH'); assert.equal(result.response.status,200); pass();
  result=await send('/api/staff/requests',{...selected,status:'cancelled'},cookie,'PATCH'); assert.equal(result.response.status,409); pass();
  selected=await row(); result=await send('/api/staff/requests',{...selected,status:'quoted'},cookie,'PATCH'); assert.equal(result.response.status,400); pass();
  result=await send('/api/staff/requests',{...selected,status:'quoted',quote_amount:2000,quote_details:'Local fixture quotation; permit and supplier terms are specified.'},cookie,'PATCH'); assert.equal(result.response.status,200); pass();
  selected=await row(); result=await send('/api/staff/requests',{...selected,status:'confirmed',availability_checked:true},cookie,'PATCH'); assert.equal(result.response.status,400); pass();
  result=await send('/api/staff/requests',{...selected,status:'confirmed',availability_checked:true,customer_accepted:true,internal_note:'Staff-only local note',public_note:'Your local test journey is confirmed.'},cookie,'PATCH'); assert.equal(result.response.status,200); pass();
  result=await send('/api/requests/track',{reference:receipt.reference,code:receipt.trackingCode}); assert.equal(result.data.status,'confirmed'); assert.equal(result.data.quote_amount,2000); assert.equal(result.data.internal_note,undefined); pass();
  selected=await row(); result=await send('/api/staff/requests',{...selected,status:'completed'},cookie,'PATCH'); assert.equal(result.response.status,200); pass();
  selected=await row(); result=await send('/api/staff/requests',{...selected,status:'reviewing'},cookie,'PATCH'); assert.equal(result.response.status,400); pass();
  assert.equal((await db.query('select count(*)::int as n from hillsome_request_events')).rows[0].n,4); pass();
  for(let i=0;i<6;i++){result=await send('/api/requests',{submissionId:randomUUID(),draft:{...travel,mode:'enquiry'}},null,'POST',base,'10.0.0.2');assert.equal(result.response.status,i<5?201:429);} pass();
  const community = await send('/api/requests',{submissionId:randomUUID(),draft:{...travel,kind:'community',mode:'enquiry',focus:'education'}},null,'POST',base,'10.0.0.3'); assert.equal(community.response.status,201); pass();
  let communityRow=(await send('/api/staff/requests',{},cookie,'GET')).data.rows.find(r=>r.reference===community.data.reference);
  result=await send('/api/staff/requests',{...communityRow,status:'reviewing'},cookie,'PATCH'); assert.equal(result.response.status,200);
  communityRow=(await send('/api/staff/requests',{},cookie,'GET')).data.rows.find(r=>r.reference===community.data.reference);
  result=await send('/api/staff/requests',{...communityRow,status:'quoted',quote_amount:100,quote_details:'Local fixture description'},cookie,'PATCH'); assert.equal(result.response.status,400); pass();
  result=await send('/api/staff/requests',{...communityRow,status:'completed'},cookie,'PATCH'); assert.equal(result.response.status,200); pass();
  result=await send('/api/staff/session',{},cookie,'DELETE'); assert.equal(result.response.status,200); result=await send('/api/staff/requests',{},cookie,'GET'); assert.equal(result.response.status,401); pass();
  console.log(`${checks} checks passed: validation, catalogue integrity, Postgres permissions, direct submission, idempotency, origin protection, rate limiting, private tracking, staff auth, session revocation, quotation, confirmation, concurrency and audit trail.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{if(app){app.kill('SIGTERM');await once(app,'exit').catch(()=>{});}if(fixture)await new Promise(resolve=>fixture.close(resolve));if(db)await db.close();});
