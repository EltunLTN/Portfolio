export type ValidContact = { name:string; email:string; subject:string; message:string; company:string; website:string; sourcePage:string; startedAt:number };
const clean=(value:unknown,max:number)=>typeof value==="string"?value.replace(/\0/g,"").trim().slice(0,max):"";
export function validateContactInput(value:unknown, now=Date.now()): {ok:true;data:ValidContact}|{ok:false;code:string} {
  if (!value || typeof value!=="object" || Array.isArray(value)) return {ok:false,code:"INVALID_JSON"};
  const input=value as Record<string,unknown>;
  const data={name:clean(input.name,80),email:clean(input.email,160),subject:clean(input.subject,120),message:clean(input.message,3000),company:clean(input.company,120),website:clean(input.website,200),sourcePage:clean(input.sourcePage,240),startedAt:Number(input.startedAt)};
  if (data.website) return {ok:true,data};
  if (data.name.length<2||data.subject.length<3||data.message.length<20||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return {ok:false,code:"VALIDATION_FAILED"};
  if (!Number.isFinite(data.startedAt)||now-data.startedAt<2500||now-data.startedAt>86_400_000) return {ok:false,code:"FORM_TIMING_INVALID"};
  return {ok:true,data};
}

export function isAllowedContactOrigin(origin:string|null, requestUrl:string, configuredUrl?:string):boolean {
  if (!origin) return false;
  try { return new Set([new URL(requestUrl).origin,new URL(configuredUrl??requestUrl).origin]).has(origin); } catch { return false; }
}
