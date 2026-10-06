// Loaded only by the local contract-test process. Production has no endpoint overrides.
const originalFetch=globalThis.fetch;
const hosts=new Set(['api.flutterwave.com','api.resend.com','api.frankfurter.dev','places.googleapis.com','hillsometrails.com']);
globalThis.fetch=(input,options)=>{
 const value=typeof input==='string'?input:input instanceof URL?input.href:input.url;
 const url=new URL(value);
 if(hosts.has(url.hostname))return originalFetch(process.env.HILLSOME_TEST_PROVIDER_FIXTURE+'/provider/'+url.hostname+url.pathname+url.search,options);
 if(!['localhost','127.0.0.1'].includes(url.hostname))throw Error('External network is disabled in provider contract tests.');
 return originalFetch(input,options);
};
