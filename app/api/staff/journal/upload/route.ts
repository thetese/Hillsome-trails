import { randomUUID } from 'node:crypto';
import { errorResponse, requireStaff, sameOrigin, ServiceError } from '@/lib/requests-server';
const extensions:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/avif':'avif'};
export async function POST(request:Request){
 try {
  sameOrigin(request);await requireStaff();
  const form=await request.formData(),file=form.get('image');
  if(!(file instanceof File)||!extensions[file.type]||file.size<1||file.size>6291456)throw new ServiceError('Upload a JPEG, PNG, WebP or AVIF image under 6 MB.',400);
  const base=(process.env.SUPABASE_URL||'').replace(/\/$/,'');
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!base||!key)throw new ServiceError('Image upload is not configured for this staff workspace.',503);
  const name=randomUUID()+'.'+extensions[file.type];
  const target=base+'/storage/v1/object/hillsome-journal/'+name;
  const result=await fetch(target,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':file.type,'x-upsert':'false'},body:await file.arrayBuffer(),signal:AbortSignal.timeout(20000)});
  if(!result.ok){console.error('journal_image_upload_failed',result.status);throw new ServiceError('The image could not be uploaded. Check the Journal storage bucket.',503);}
  return Response.json({url:base+'/storage/v1/object/public/hillsome-journal/'+name},{headers:{'Cache-Control':'no-store'}});
 } catch(error){return errorResponse(error);}
}
