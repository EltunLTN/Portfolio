import { getD1Binding } from "@/db";
import { isAllowedContactOrigin, validateContactInput } from "@/lib/contact/validation";

export const dynamic = "force-dynamic";
const MAX_BODY_BYTES = 16_000;
const DESTINATION = "eltunjalilli@gmail.com";

async function digest(value:string) { const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)); return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2,"0")).join(""); }
function failure(status:number, code:string, message="The message could not be sent. Please try again or email eltunjalilli@gmail.com directly.") { return Response.json({ok:false,code,message},{status}); }

export async function POST(request:Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return failure(413,"BODY_TOO_LARGE");
  const origin = request.headers.get("origin");
  if (!isAllowedContactOrigin(origin,request.url,process.env.NEXT_PUBLIC_SITE_URL)) return failure(403,"ORIGIN_REJECTED");
  let body:unknown;
  try { const raw=await request.text(); if (raw.length>MAX_BODY_BYTES) return failure(413,"BODY_TOO_LARGE"); body=JSON.parse(raw); }
  catch { return failure(400,"INVALID_JSON","Please check the form and try again."); }
  const validation=validateContactInput(body);
  if(!validation.ok) return failure(400,validation.code,"Please check the form and try again.");
  const {name,email,subject,message,company,website,sourcePage}=validation.data;
  if (website) return Response.json({ok:true,data:{accepted:true}});
  const apiKey=process.env.RESEND_API_KEY, from=process.env.CONTACT_FROM_EMAIL, to=process.env.CONTACT_TO_EMAIL || DESTINATION;
  if (!apiKey || !from) return failure(503,"CONTACT_NOT_CONFIGURED");
  const ip=request.headers.get("cf-connecting-ip") ?? "unavailable";
  const ipHash=await digest(`probabil-contact:${ip}`), now=new Date(), cutoff=new Date(now.getTime()-3_600_000).toISOString();
  const idempotency=(request.headers.get("idempotency-key") ?? "").trim();
  if (!/^[A-Za-z0-9_.:-]{8,128}$/.test(idempotency)) return failure(400,"INVALID_IDEMPOTENCY_KEY","Please reload the form and try again.");
  const day=now.toISOString().slice(0,10), requestHash=await digest(`${day}\n${email.toLowerCase()}\n${subject}\n${message}`);
  const db=getD1Binding();
  const rate=await db.prepare("SELECT COUNT(*) AS count FROM contact_rate_limits WHERE ip_hash = ? AND created_at >= ?").bind(ipHash,cutoff).first<{count:number}>();
  if (Number(rate?.count??0)>=5) return failure(429,"RATE_LIMITED","Too many messages were submitted. Please try again later or email eltunjalilli@gmail.com directly.");
  const duplicate=await db.prepare("SELECT status FROM contact_submissions WHERE request_hash = ? OR idempotency_key = ? LIMIT 1").bind(requestHash,idempotency).first<{status:string}>();
  if (duplicate) return Response.json({ok:true,data:{accepted:true,duplicate:true}});
  const submissionId=crypto.randomUUID();
  await db.batch([
    db.prepare("INSERT INTO contact_rate_limits (id,ip_hash,created_at) VALUES (?,?,?)").bind(crypto.randomUUID(),ipHash,now.toISOString()),
    db.prepare("INSERT INTO contact_submissions (id,request_hash,idempotency_key,status,created_at) VALUES (?,?,?,?,?)").bind(submissionId,requestHash,idempotency,"pending",now.toISOString()),
  ]);
  const textBody=["New PROBABIL contact message","",`Name: ${name}`,`Email: ${email}`,`Subject: ${subject}`,`Company: ${company||"Not provided"}`,"","Message:",message,"",`Timestamp: ${now.toISOString()}`,`Source page: ${sourcePage||"/contact"}`].join("\n");
  try {
    const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"content-type":"application/json","Idempotency-Key":idempotency},body:JSON.stringify({from,to:[to],reply_to:email,subject:`PROBABIL contact: ${subject}`,text:textBody}),signal:AbortSignal.timeout(10_000)});
    const provider=await response.json().catch(()=>null) as {id?:string}|null;
    if (!response.ok || !provider?.id) { console.error("CONTACT_PROVIDER_FAILED",response.status); await db.prepare("UPDATE contact_submissions SET status='failed' WHERE id=?").bind(submissionId).run(); return failure(502,"PROVIDER_FAILED"); }
    await db.prepare("UPDATE contact_submissions SET status='sent', provider_id=? WHERE id=?").bind(provider.id,submissionId).run();
    return Response.json({ok:true,data:{accepted:true}});
  } catch { console.error("CONTACT_PROVIDER_UNREACHABLE"); await db.prepare("UPDATE contact_submissions SET status='failed' WHERE id=?").bind(submissionId).run().catch(()=>undefined); return failure(502,"PROVIDER_FAILED"); }
}
