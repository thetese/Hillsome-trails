import {ServiceError,errorResponse} from '@/lib/requests-server';
const currencies=['USD','RWF','EUR','GBP','CAD','AUD','CHF','JPY'];
export async function GET(request:Request){try{const q=new URL(request.url).searchParams,base=q.get('base')||'USD',quote=q.get('quote')||'RWF';if(!currencies.includes(base)||!currencies.includes(quote))throw new ServiceError('Choose a supported currency.',400);
 if(base===quote)return Response.json({base,quote,rate:1,date:new Date().toISOString().slice(0,10)});
 const r=await fetch(`https://api.frankfurter.dev/v2/rate/${base}/${quote}`,{next:{revalidate:3600},signal:AbortSignal.timeout(8000)});if(!r.ok)throw new ServiceError('Exchange rates are temporarily unavailable.');const d=await r.json();if(!Number.isFinite(d.rate)||d.rate<=0||typeof d.date!=='string')throw new ServiceError('Exchange rates are temporarily unavailable.');return Response.json(d,{headers:{'Cache-Control':'public, max-age=300, s-maxage=3600'}});
}catch(e){return errorResponse(e);}}
