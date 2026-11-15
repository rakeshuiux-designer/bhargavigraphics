import {NextResponse} from "next/server";
export const runtime="nodejs";
const bad=(e:string,s=400)=>NextResponse.json({error:e},{status:s});
export async function POST(req:Request){
const fd=await req.formData();const g=(k:string)=>String(fd.get(k)||"").trim().slice(0,2000);
if(g("website"))return NextResponse.json({ok:true});
const products=fd.getAll("products").map(String).filter(Boolean);
if(!g("name")||!/^[6-9]\d{9}$/.test(g("mobile"))||!/^\S+@\S+\.\S+$/.test(g("email"))||!g("quantity")||!g("location")||!products.length)return bad("Please complete all required fields with valid details.");
const SU=process.env.SUPABASE_URL,SK=process.env.SUPABASE_SERVICE_KEY;
if(!SU||!SK)return bad("Server is not configured yet.",500);
let fileUrl="";const file=fd.get("file");
if(file instanceof File&&file.size>0){
 if(file.size>5*1024*1024)return bad("File too large (max 5 MB).");
 const ext=(file.name.split(".").pop()||"").toLowerCase();
 if(!["pdf","jpg","jpeg","png","ai","cdr"].includes(ext))return bad("Unsupported file type.");
 const path=`${Date.now()}-${crypto.randomUUID()}.${ext}`;
 const up=await fetch(`${SU}/storage/v1/object/quotes/${path}`,{method:"POST",headers:{Authorization:`Bearer ${SK}`,"Content-Type":file.type||"application/octet-stream"},body:Buffer.from(await file.arrayBuffer())});
 if(!up.ok)return bad("File upload failed.",500);fileUrl=path}
const row={name:g("name"),company:g("company"),mobile:g("mobile"),whatsapp:g("whatsapp"),email:g("email"),products:products.join(", "),quantity:g("quantity"),size:g("size"),material:g("material"),colour:g("colour"),finishing:g("finishing"),location:g("location"),notes:g("notes"),file_path:fileUrl,status:"new"};
const db=await fetch(`${SU}/rest/v1/enquiries`,{method:"POST",headers:{apikey:SK,Authorization:`Bearer ${SK}`,"Content-Type":"application/json"},body:JSON.stringify(row)});
if(!db.ok)return bad("Could not save your enquiry. Please try WhatsApp.",500);
if(process.env.RESEND_API_KEY&&process.env.NOTIFY_EMAIL){
 const esc=(s:string)=>s.replace(/[<&>]/g,c=>({"<":"&lt;","&":"&amp;",">":"&gt;"}[c]!));
 await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:"Website <onboarding@resend.dev>",to:process.env.NOTIFY_EMAIL,reply_to:row.email,subject:`New quote request: ${row.products}`,html:Object.entries(row).map(([k,v])=>`<p><b>${k}:</b> ${esc(String(v))}</p>`).join("")})}).catch(()=>{})}
return NextResponse.json({ok:true})}
