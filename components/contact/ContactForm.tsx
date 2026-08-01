"use client";

import { useEffect, useRef, useState } from "react";
import { parseApiResponse } from "@/lib/http/api-response";

type Status="idle"|"sending"|"sent"|"error"|"rate-limited";
export function ContactForm({configured}:{configured:boolean}) {
  const [status,setStatus]=useState<Status>("idle"), [message,setMessage]=useState("");
  const startedAt=useRef(0), idempotency=useRef("");
  useEffect(()=>{ startedAt.current=Date.now(); idempotency.current=crypto.randomUUID(); },[]);
  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{event.preventDefault(); const form=event.currentTarget; setStatus("sending"); setMessage("");
    const values=Object.fromEntries(new FormData(form).entries());
    try { const response=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json","idempotency-key":idempotency.current},body:JSON.stringify({...values,startedAt:startedAt.current,sourcePage:window.location.pathname})}); const result=await parseApiResponse<{accepted:boolean}>(response); if(!result.ok){setStatus(result.code==="RATE_LIMITED"?"rate-limited":"error");setMessage(result.message);return;} setStatus("sent");setMessage("Message sent. Thank you. I will reply to the email address you provided.");form.reset(); }
    catch {setStatus("error");setMessage("The message could not be sent. Please try again or email eltunjalilli@gmail.com directly.");}
  };
  return <form className="contact-form" onSubmit={submit} noValidate>
    <div className="contact-form__row"><label>Name<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label><label>Email<input name="email" type="email" autoComplete="email" maxLength={160} required /></label></div>
    <div className="contact-form__row"><label>Subject<input name="subject" minLength={3} maxLength={120} required /></label><label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={120} /></label></div>
    <label>Message<textarea name="message" rows={7} minLength={20} maxLength={3000} required /></label>
    <label className="contact-form__honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button type="submit" disabled={!configured||status==="sending"}>{status==="sending"?"SENDING…":"SEND MESSAGE"}</button>
    <p className={`form-status form-status--${status}`} role="status" aria-live="polite">{!configured&&status==="idle"?"Secure delivery is not configured yet. Email eltunjalilli@gmail.com directly.":message}</p>
    <a className="contact-direct-email" href="mailto:eltunjalilli@gmail.com">Email eltunjalilli@gmail.com directly</a>
  </form>;
}
