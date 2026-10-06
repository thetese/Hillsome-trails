import {isLanguage} from '@/lib/i18n/language';
export async function GET(request:Request){
 const key=process.env.GOOGLE_PLACES_API_KEY,place=process.env.GOOGLE_HILLSOME_PLACE_ID;
 if(!key||!place)return Response.json({connected:false},{headers:{'Cache-Control':'no-store'}});
 const language=new URL(request.url).searchParams.get('language')||'en';if(!isLanguage(language))return Response.json({error:'Unsupported language.'},{status:400});
 try{const r=await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place)}?languageCode=${language}`,{headers:{'X-Goog-Api-Key':key,'X-Goog-FieldMask':'displayName,rating,userRatingCount,googleMapsUri,reviews,attributions'},cache:'no-store',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();const d=await r.json();
 if(!String(d.displayName?.text||'').toLowerCase().includes('hillsome'))throw Error();
 return Response.json({connected:true,rating:d.rating,count:d.userRatingCount,url:d.googleMapsUri,reviews:(d.reviews||[]).map((v:Record<string,unknown>)=>({rating:v.rating,text:v.text,author:v.authorAttribution,url:v.googleMapsUri,published:v.publishTime})),attributions:d.attributions||[]},{headers:{'Cache-Control':'no-store'}});
 }catch{return Response.json({connected:false},{headers:{'Cache-Control':'no-store'}});}
}
