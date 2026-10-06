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
  hillsome_departure_capacity: ['text','date','date'],hillsome_save_departure:['uuid','text','date','integer','boolean','timestamptz'],
  hillsome_save_terms:['uuid','uuid','numeric','text','date','uuid'],hillsome_accept_terms:['uuid','uuid','timestamptz'],
  hillsome_begin_payment:['uuid'],hillsome_settle_payment:['uuid','text','numeric','text'],
  hillsome_subscribe:['text','text','text'],hillsome_newsletter_action:['uuid','uuid','text'],
  hillsome_submit_request: ['uuid','text','text','text','jsonb','text'],
  hillsome_update_request: ['uuid','uuid','timestamptz','text','text','text','numeric','text','text','boolean','boolean'],
};
let db, fixture, app; let checks = 0;const provider={emails:[],contacts:new Map(),payments:new Map(),tampered:false};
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
  await db.exec(fs.readFileSync('database/booking-features.sql', 'utf8'));
  await db.query('insert into auth.users(id) values ($1)', [staffId]);
  await db.query('insert into hillsome_staff(user_id) values ($1)', [staffId]);
  for (const role of ['anon','authenticated']) {
    await db.exec(`set role ${role}`);
    for (const table of ['hillsome_requests','hillsome_staff','hillsome_staff_sessions','hillsome_request_events','hillsome_backend_access','hillsome_departures','hillsome_booking_terms','hillsome_payments','hillsome_subscribers']) { await assert.rejects(() => db.query(`select * from ${table}`)); pass(); }
    await assert.rejects(() => db.query('select hillsome_rate_limit($1,5,3600)', ['a'.repeat(64)])); pass();
    await db.exec('reset role');
  }
  fixture = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://fixture'); let body = ''; for await (const chunk of req) body += chunk;
    const json = body ? JSON.parse(body) : {};
    const reply = (status, data) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(status === 204 ? '' : JSON.stringify(data)); };
    try {
      if (url.pathname === '/functions/v1/hillsome-request-store') { const r = await edgeHandler(new Request('http://fixture'+req.url, { method:req.method, headers:req.headers, body })); res.writeHead(r.status, {'Content-Type':'application/json'});res.end(await r.text());return; }
      
      if(url.pathname.startsWith('/provider/')){
        const path=url.pathname.replace(/^\/provider\/[^/]+/,'');
        if(url.pathname.includes('api.resend.com')){
          if(path==='/emails'){provider.emails.push(json);return reply(200,{id:randomUUID()});}
          if(path==='/contacts'){provider.contacts.set(json.email,{...json,id:randomUUID()});return reply(200,provider.contacts.get(json.email));}
          const email=decodeURIComponent(path.split('/')[2]);
          if(req.method==='GET')return provider.contacts.has(email)?reply(200,provider.contacts.get(email)):reply(404,{name:'not_found'});
          if(req.method==='PATCH'){Object.assign(provider.contacts.get(email),json);return reply(200,{id:provider.contacts.get(email).id});}
          if(path.includes('/segments/'))return reply(200,{id:'local-segment'});
        }
        if(path==='/v3/payments'){assert.equal(json.amount,500);assert.equal(json.currency,'USD');const id=String(provider.payments.size+101);provider.payments.set(id,{id:Number(id),tx_ref:json.tx_ref,amount:json.amount,currency:json.currency,status:'successful'});return reply(200,{status:'success',data:{link:'https://checkout.flutterwave.com/v3/hosted/pay/local-test'}});}
        if(path.includes('/verify')){const data={...provider.payments.get(path.split('/')[3])};if(provider.tampered)data.amount=1;return reply(200,{status:'success',data});}
        if(url.pathname.includes('api.frankfurter.dev'))return reply(200,{base:'USD',quote:'RWF',date:'2026-10-05',rate:1477.89});
        if(url.pathname.includes('places.googleapis.com'))return reply(200,{displayName:{text:'Hillsome Trails'},rating:4.9,userRatingCount:23,googleMapsUri:'https://maps.google.com/local-fixture',reviews:[{rating:5,text:{text:'Local fixture review'},authorAttribution:{displayName:'Fixture author',uri:'https://maps.google.com/fixture-author',photoUri:'https://example.com/fixture-photo'},googleMapsUri:'https://maps.google.com/fixture-review'}],attributions:[]});
        if(url.pathname.includes('hillsometrails.com')){res.writeHead(200,{'Content-Type':'text/html'});return res.end('<pre class="ti-widget"><div class="ti-review"><p>Local fixture review</p><script>alert(1)</script><img src="https://cdn.trustindex.io/fixture.png" onerror="alert(1)"><a href="javascript:alert(1)">unsafe link</a></div></pre>');}
        return reply(404,{});
      }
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
      if (!['hillsome_staff','hillsome_staff_sessions','hillsome_requests','hillsome_backend_access','hillsome_departures','hillsome_booking_terms','hillsome_payments','hillsome_subscribers'].includes(table)) return reply(404, {});
      if (req.method === 'POST' && table === 'hillsome_staff_sessions') {
        await db.query('insert into hillsome_staff_sessions(token_hash,user_id,expires_at) values($1,$2,$3) on conflict(token_hash) do update set expires_at=excluded.expires_at', [json.token_hash,json.user_id,json.expires_at]); return reply(204);
      }
      let clauses = [], values = [];
      for (const [key, value] of url.searchParams) {
        if (['select','order','limit','offset'].includes(key)) continue;
        assert.ok(['id','request_id','reference','tracking_hash','status','user_id','enabled','token_hash','expires_at'].includes(key));
        const dot = value.indexOf('.'), op = value.slice(0,dot); assert.ok(['eq','gt'].includes(op)); values.push(value.slice(dot+1)); clauses.push(`${key} ${op === 'eq' ? '=' : '>'} $${values.length}`);
      }
      const where = clauses.length ? ' where '+clauses.join(' and ') : '';
      if(req.method==='PATCH'){
        const fields=Object.keys(json);assert.ok(fields.every(k=>['checkout_url','provider_synced'].includes(k)));
        const updates=fields.map(k=>{values.push(json[k]);return `${k}=$${values.length}`;});
        await db.query(`update ${table} set ${updates.join(',')}${where}`,values);return reply(204);
      }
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
  app = spawn(process.execPath, ['--require','./tests/provider-fixture.cjs','node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3199'], { stdio: ['ignore','pipe','pipe'], env: { ...process.env, HILLSOME_TEST_PROVIDER_FIXTURE:`http://127.0.0.1:${fixturePort}`, FLW_SECRET_KEY:'local-only',FLW_SECRET_HASH:'local-hook-secret',HILLSOME_PAYMENTS_ENABLED:'true',RESEND_API_KEY:'local-only',NEWSLETTER_FROM:'Local fixture <fixture@example.com>',NEWSLETTER_SEGMENT_ID:'local-segment',GOOGLE_PLACES_API_KEY:'local-only',GOOGLE_HILLSOME_PLACE_ID:'fixture-business', SUPABASE_URL: `http://127.0.0.1:${fixturePort}`, SUPABASE_SERVICE_ROLE_KEY: 'local-service-fixture', SUPABASE_REQUESTS_PROXY: `http://127.0.0.1:${fixturePort}/functions/v1/hillsome-request-store`, REQUEST_TOKEN_SECRET: 'local-test-only-secret-'.repeat(3) } });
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

  // Capacity and deposit state are exercised against Postgres, not UI snapshots.
  const featureId=randomUUID(), competitor=randomUUID();
  async function fixtureRequest(id,ref,guests=2){await db.query('select hillsome_submit_request($1,$2,$3,$4,$5,$6)',[id,ref,hash('local-private-token'),hash(id),JSON.stringify({...travel,guests}),hash(id+'rate')]);}
  await fixtureRequest(featureId,'HT-ABCDEF000001');await fixtureRequest(competitor,'HT-ABCDEF000002');
  await db.query('select hillsome_save_departure($1,$2,$3,$4,$5,$6)',[staffId,travel.tour,travel.start,2,false,null]);
  let calendar=await fetch(base+'/api/availability?tour='+travel.tour+'&month=2027-03');assert.equal(calendar.status,200);assert.equal((await calendar.json()).days[0].remaining,2);pass();
  async function quote(id){await db.query("update hillsome_requests set status='quoted',quote_amount=2000,quote_currency='USD',quote_details='Approved local test quotation' where id=$1",[id]);}
  await quote(featureId);await quote(competitor);
  await assert.rejects(()=>db.query('select hillsome_begin_payment($1)',[featureId]),/payment_not_ready/);pass();
  await assert.rejects(()=>db.query('select hillsome_save_terms($1,$2,$3,$4,$5,$6)',[randomUUID(),featureId,500,'Deposit and cancellation terms confirmed.','2027-02-01',null]),/staff_required/);pass();
  await assert.rejects(()=>db.query('select hillsome_save_terms($1,$2,$3,$4,$5,$6)',[staffId,featureId,2500,'Deposit and cancellation terms confirmed.','2027-02-01',null]),/invalid_terms/);pass();
  await db.query('select hillsome_save_terms($1,$2,$3,$4,$5,$6)',[staffId,featureId,500,'Deposit and cancellation terms confirmed.','2027-02-01',null]);
  let terms=(await db.query('select * from hillsome_booking_terms where request_id=$1',[featureId])).rows[0];
  let stamp=(await db.query('select updated_at from hillsome_requests where id=$1',[featureId])).rows[0].updated_at;
  await assert.rejects(()=>db.query('select hillsome_accept_terms($1,$2,$3)',[featureId,randomUUID(),stamp]),/request_conflict/);pass();
  await assert.rejects(()=>db.query('select hillsome_accept_terms($1,$2,$3)',[featureId,terms.version,'2000-01-01']),/request_conflict/);pass();
  await db.query('select hillsome_accept_terms($1,$2,$3)',[featureId,terms.version,stamp]);
  await db.query("update hillsome_requests set status='confirmed',availability_checked=true where id=$1",[featureId]);
  await assert.rejects(()=>db.query("update hillsome_requests set status='confirmed',availability_checked=true,customer_accepted=true where id=$1",[competitor]),/departure_full/);pass();
  calendar=await fetch(base+'/api/availability?tour='+travel.tour+'&month=2027-03');assert.equal((await calendar.json()).days[0].remaining,0);pass();
  const slot=(await db.query('select updated_at from hillsome_departures')).rows[0];
  await assert.rejects(()=>db.query('select hillsome_save_departure($1,$2,$3,$4,$5,$6)',[staffId,travel.tour,travel.start,1,false,slot.updated_at]),/capacity_below_bookings/);pass();
  const payment=(await db.query('select hillsome_begin_payment($1) as value',[featureId])).rows[0].value;
  assert.equal(Number(payment.amount),500);assert.equal(payment.currency,'USD');pass();
  assert.equal((await db.query('select hillsome_begin_payment($1) as value',[featureId])).rows[0].value.id,payment.id);pass();
  await assert.rejects(()=>db.query("update hillsome_requests set quote_amount=2100 where id=$1",[featureId]),/payment_in_progress/);pass();
  await assert.rejects(()=>db.query('select hillsome_save_terms($1,$2,$3,$4,$5,$6)',[staffId,featureId,600,'Changed deposit and cancellation terms.','2027-02-01',terms.version]),/payment_in_progress/);pass();
  for(const [amount,currency] of [[1,'USD'],[500,'EUR'],[null,'USD'],[500,null],[null,null]]){await assert.rejects(()=>db.query('select hillsome_settle_payment($1,$2,$3,$4)',[payment.id,'local-provider-1',amount,currency]),/payment_mismatch/);pass();}
  await db.query('select hillsome_settle_payment($1,$2,$3,$4)',[payment.id,'local-provider-1',500,'USD']);
  await db.query('select hillsome_settle_payment($1,$2,$3,$4)',[payment.id,'local-provider-1',500,'USD']);assert.equal((await db.query('select count(*)::int as n from hillsome_payments where status=\'paid\'')).rows[0].n,1);pass();
  await assert.rejects(()=>db.query('select hillsome_settle_payment($1,$2,$3,$4)',[payment.id,'different-provider',500,'USD']),/payment_mismatch/);pass();
  await assert.rejects(()=>db.query('select hillsome_begin_payment($1)',[featureId]),/deposit_already_paid/);pass();
  let sub=(await db.query('select hillsome_subscribe($1,$2,$3) as value',['subscriber@example.com','fr',hash('newsletter-1')])).rows[0].value;
  await assert.rejects(()=>db.query('select hillsome_newsletter_action($1,$2,$3)',[sub.id,randomUUID(),'confirm']),/newsletter_token_invalid/);pass();
  await db.query('select hillsome_newsletter_action($1,$2,$3)',[sub.id,sub.nonce,'confirm']);
  await db.query('select hillsome_newsletter_action($1,$2,$3)',[sub.id,sub.nonce,'unsubscribe']);
  await assert.rejects(()=>db.query('select hillsome_newsletter_action($1,$2,$3)',[sub.id,sub.nonce,'confirm']),/newsletter_token_invalid/);pass();
  const renewed=(await db.query('select hillsome_subscribe($1,$2,$3) as value',['subscriber@example.com','rw',hash('newsletter-2')])).rows[0].value;assert.notEqual(renewed.nonce,sub.nonce);pass();
  await assert.rejects(()=>db.query('select hillsome_newsletter_action($1,$2,$3)',[sub.id,sub.nonce,'confirm']),/newsletter_token_invalid/);pass();
  await db.query("update hillsome_subscribers set expires_at=now()-interval '1 hour' where id=$1",[sub.id]);
  await assert.rejects(()=>db.query('select hillsome_newsletter_action($1,$2,$3)',[renewed.id,renewed.nonce,'confirm']),/newsletter_token_expired/);pass();
  for(const role of ['anon','authenticated']){await db.exec(`set role ${role}`);await assert.rejects(()=>db.query('select hillsome_departure_capacity($1,$2,$3)',[travel.tour,'2027-03-01','2027-03-31']));await assert.rejects(()=>db.query('select hillsome_begin_payment($1)',[featureId]));pass();await db.exec('reset role');}
  for(const [path,status] of [['/api/availability?tour=unknown&month=2027-03',400],['/api/availability?tour='+travel.tour+'&month=2027-13',400],['/api/staff/departures',401]]){const r=await fetch(base+path);assert.equal(r.status,status);pass();}

  // Provider calls are redirected only inside this test child; no email or money leaves the fixture.
  const providerId=randomUUID(),privateCode='b'.repeat(64),providerRef='HT-ABCDEF000003';
  await db.query('select hillsome_submit_request($1,$2,$3,$4,$5,$6)',[providerId,providerRef,hash(privateCode),hash(providerId),JSON.stringify({...travel,start:'2027-03-07',end:'2027-03-08'}),hash(providerId+'rate')]);await quote(providerId);
  await db.query('select hillsome_save_terms($1,$2,$3,$4,$5,$6)',[staffId,providerId,500,'Deposit and cancellation terms approved.','2027-02-01',null]);
  terms=(await db.query('select * from hillsome_booking_terms where request_id=$1',[providerId])).rows[0];stamp=(await db.query('select updated_at from hillsome_requests where id=$1',[providerId])).rows[0].updated_at;
  let pbody={reference:providerRef,code:privateCode,consent:true,version:terms.version,expected:stamp};
  result=await send('/api/booking/accept',{...pbody,consent:false});assert.equal(result.response.status,400);pass();
  result=await send('/api/booking/accept',pbody);assert.equal(result.response.status,200,JSON.stringify(result.data));pass();
  result=await send('/api/booking/checkout',pbody);assert.equal(result.response.status,409);pass();
  await db.query("update hillsome_requests set status='confirmed',availability_checked=true where id=$1",[providerId]);
  result=await send('/api/booking/checkout',{...pbody,amount:1,currency:'EUR'});assert.equal(result.response.status,200,JSON.stringify(result.data));assert.equal(result.data.url,'https://checkout.flutterwave.com/v3/hosted/pay/local-test');pass();
  result=await send('/api/booking/checkout',pbody);assert.equal(result.response.status,200);assert.equal(provider.payments.size,1);pass();
  let webhook=await fetch(base+'/api/webhooks/flutterwave',{method:'POST',headers:{'Content-Type':'application/json','verif-hash':'wrong'},body:JSON.stringify({event:'charge.completed',data:{status:'successful',id:101}})});assert.equal(webhook.status,401);pass();
  provider.tampered=true;result=await send('/api/booking/payment-verify',{...pbody,transaction_id:'101'});assert.equal(result.response.status,400);assert.equal((await db.query('select status from hillsome_payments where request_id=$1',[providerId])).rows[0].status,'pending');pass();
  provider.tampered=false;
  for(let i=0;i<2;i++){webhook=await fetch(base+'/api/webhooks/flutterwave',{method:'POST',headers:{'Content-Type':'application/json','verif-hash':'local-hook-secret'},body:JSON.stringify({event:'charge.completed',data:{status:'successful',id:101,amount:1}})});assert.equal(webhook.status,200,await webhook.text());}pass();
  result=await send('/api/booking/payment-verify',{...pbody,transaction_id:'101'});assert.equal(result.data.paid,true);pass();
  result=await send('/api/booking/payment-verify',{...pbody,reference:receipt.reference,code:receipt.trackingCode,transaction_id:'101'});assert.equal(result.response.status,409);pass();
  const newsletter={email:'double-opt-in@example.com',language:'rw',consent:true};
  result=await send('/api/newsletter',{...newsletter,consent:false});assert.equal(result.response.status,400);pass();
  result=await send('/api/newsletter',newsletter);assert.equal(result.response.status,200,JSON.stringify(result.data));assert.equal(provider.contacts.size,0);assert.match(provider.emails.at(-1).subject,/Emeza/);pass();
  const confirmation=new URL(provider.emails.at(-1).text.trim().split('\n').at(-1));const token=Object.fromEntries(new URLSearchParams(confirmation.hash.slice(1)));assert.equal(confirmation.search,'');
  result=await send('/api/newsletter',{...token,action:'confirm',code:'a'.repeat(64)},null,'PATCH');assert.equal(result.response.status,400);pass();
  result=await send('/api/newsletter',{...token,action:'confirm'},null,'PATCH');assert.equal(result.response.status,200,JSON.stringify(result.data));assert.equal(provider.contacts.get(newsletter.email).unsubscribed,false);assert.match(provider.emails.at(-1).subject,/byemejwe/);pass();
  const unsub=new URL(provider.emails.at(-1).text.trim().split('\n').at(-1));const stop=Object.fromEntries(new URLSearchParams(unsub.hash.slice(1)));
  result=await send('/api/newsletter',{...stop,action:'unsubscribe'},null,'PATCH');assert.equal(result.response.status,200);assert.equal(provider.contacts.get(newsletter.email).unsubscribed,true);pass();
  result=await send('/api/newsletter',{...token,action:'confirm'},null,'PATCH');assert.equal(result.response.status,400);pass();
  result=await send('/api/newsletter',newsletter);assert.equal(result.response.status,200);const second=new URL(provider.emails.at(-1).text.trim().split('\n').at(-1));result=await send('/api/newsletter',{...Object.fromEntries(new URLSearchParams(second.hash.slice(1))),action:'confirm'},null,'PATCH');assert.equal(result.response.status,200,JSON.stringify(result.data));assert.equal(provider.contacts.get(newsletter.email).unsubscribed,false);pass();
  const currency=await fetch(base+'/api/currency?base=USD&quote=RWF');assert.equal((await currency.json()).rate,1477.89);pass();
  const google=await fetch(base+'/api/reviews/google?language=fr');assert.match(google.headers.get('cache-control'),/no-store/);const feed=await google.json();assert.equal(feed.connected,true);assert.equal(feed.reviews[0].author.uri,'https://maps.google.com/fixture-author');pass();
  const trip=await fetch(base+'/api/reviews/tripadvisor');const widget=await trip.text();assert.equal(trip.status,200);assert.ok(widget.includes('Local fixture review'));assert.ok(!widget.includes('alert(1)'));assert.ok(!widget.includes('javascript:'));assert.match(trip.headers.get('content-security-policy'),/frame-ancestors 'self'/);pass();
  for(const [language,content] of [['fr','Convertissez votre budget de voyage.'],['rw','Vunja ingengo y’imari y’urugendo.']]){const html=await(await fetch(base+'/travel-tools',{headers:{'accept-language':language}})).text();assert.ok(html.includes(content));pass();}
  const activeSub=(await db.query('select * from hillsome_subscribers where email=$1',[newsletter.email])).rows[0];await db.query("update hillsome_subscribers set expires_at=now()-interval '1 hour' where id=$1",[activeSub.id]);await assert.rejects(()=>db.query('select hillsome_newsletter_action($1,$2,$3)',[activeSub.id,activeSub.nonce,'confirm']),/newsletter_token_expired/);pass();
  console.log(`${checks} checks passed: validation, catalogue integrity, Postgres permissions, direct submission, idempotency, origin protection, rate limiting, private tracking, staff auth, session revocation, quotation, confirmation, concurrency, audit trail, departure capacity, deposit locks, verified settlement, newsletter consent and unsubscribe tokens.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{if(app){app.kill('SIGTERM');await once(app,'exit').catch(()=>{});}if(fixture)await new Promise(resolve=>fixture.close(resolve));if(db)await db.close();});
