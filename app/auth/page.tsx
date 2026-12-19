"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const [kind,setKind]=useState<"signin"|"signup">("signin");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase=createClient();
      if(kind==="signup") {
        const {error}=await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:window.location.origin+"/auth"}});
        if(error) throw error;
        setMessage("Check your email for a verification link. After verifying, access remains restricted until the service operator completes the required approval process.");
      } else {
        const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
        if(error) throw error;
        window.location.assign("/");
      }
    } catch(e) {setError(e instanceof Error?e.message:"Unable to complete sign-in. Please try again.");}
    finally {setBusy(false);}
  }
  return <main className="auth-page"><header><Link className="auth-brand" href="/">E / EMOSMESIS</Link><Link href="/">Back to home</Link></header><section className="auth-card"><p className="eyebrow">YOUR WORKSPACE</p><h1>{kind==="signin"?"Welcome back.":"Create an account."}</h1><p className="auth-subtitle">Sign in securely to continue to Emosmesis AI.</p><div className="auth-tabs"><button type="button" className={kind==="signin"?"active":""} onClick={()=>{setKind("signin");setMessage("");setError("");}}>Sign in</button><button type="button" className={kind==="signup"?"active":""} onClick={()=>{setKind("signup");setMessage("");setError("");}}>Create account</button></div><form onSubmit={submit}><label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/><label htmlFor="password">Password</label><input id="password" type="password" autoComplete={kind==="signin"?"current-password":"new-password"} required minLength={10} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/><p className="auth-note">Use at least 10 characters. Never reuse a password from another account.</p><button className="auth-submit" disabled={busy}>{busy?"Please wait…":kind==="signin"?"Sign in":"Create account"}</button></form>{error&&<p className="auth-error" role="alert">{error}</p>}{message&&<p className="auth-success" role="status">{message}</p>}<div className="guardian-notice"><strong>Guardian approval and safety</strong><p>New accounts cannot use the AI until the service operator verifies the applicable age and guardian-consent requirements. We do not treat a checkbox or typed parent email as verified consent. Ask your parent or guardian to contact the service operator using the official contact details once published.</p></div><p className="auth-legal">By continuing, you agree to the <Link href="/terms">Terms</Link> and acknowledge the <Link href="/privacy">Privacy Policy</Link>.</p></section><footer>EMOSMESIS AI · ACCOUNT ACCESS</footer></main>;
}
