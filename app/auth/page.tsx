"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type AuthKind = "signin" | "signup" | "reset" | "newpassword";

export default function AuthPage() {
  const [kind, setKind] = useState<AuthKind>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setKind("newpassword");
        setMessage("Choose a new password for your account.");
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (kind === "newpassword") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setPassword("");
        setKind("signin");
        setMessage("Your password has been updated. You can now sign in.");
      } else if (kind === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin + "/auth"
        });
        if (error) throw error;
        setMessage("If an account exists for this address, a password reset email will be sent. Follow its instructions to continue.");
      } else if (kind === "signup") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin + "/auth" }
        });
        if (error) throw error;
        setMessage("Check your email for a verification link. After verifying, access remains restricted until the service operator completes the required approval process.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        window.location.assign("/");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to complete this request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function changeKind(next: AuthKind) {
    setKind(next);
    setMessage("");
    setError("");
  }

  return <main className="auth-page">
    <header><Link className="auth-brand" href="/">E / EMOSMESIS</Link><Link href="/">Back to home</Link></header>
    <section className="auth-card">
      <p className="eyebrow">YOUR WORKSPACE</p>
      <h1>{kind === "signin" ? "Welcome back." : kind === "signup" ? "Create an account." : "Reset password."}</h1>
      <p className="auth-subtitle">{kind === "reset" ? "Enter your account email and we will send reset instructions if it exists." : kind === "newpassword" ? "Choose a new password to finish resetting your account." : "Sign in securely to continue to Emosmesis AI."}</p>
      {kind !== "reset" && kind !== "newpassword" && <div className="auth-tabs">
        <button type="button" className={kind === "signin" ? "active" : ""} onClick={() => changeKind("signin")}>Sign in</button>
        <button type="button" className={kind === "signup" ? "active" : ""} onClick={() => changeKind("signup")}>Create account</button>
      </div>}
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} />
        {kind !== "reset" && <>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete={kind === "signin" ? "current-password" : "new-password"} required minLength={10} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} />
          <p className="auth-note">Use at least 10 characters. Never reuse a password from another account.</p>
        </>}
        <button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : kind === "reset" ? "Send reset email" : kind === "newpassword" ? "Update password" : kind === "signin" ? "Sign in" : "Create account"}</button>
      </form>
      {kind === "signin" && <p className="auth-legal"><button type="button" className="text-button" onClick={() => changeKind("reset")}>Forgot password?</button></p>}
      {(kind === "reset" || kind === "newpassword") && <p className="auth-legal"><button type="button" className="text-button" onClick={() => changeKind("signin")}>Back to sign in</button></p>}
      {error && <p className="auth-error" role="alert">{error}</p>}
      {message && <p className="auth-success" role="status">{message}</p>}
      <div className="guardian-notice"><strong>Guardian approval and safety</strong><p>New accounts cannot use the AI until the service operator verifies the applicable age and guardian-consent requirements. A checkbox or typed parent email is not verified consent.</p></div>
      <p className="auth-legal">By continuing, you agree to the <Link href="/terms">Terms</Link> and acknowledge the <Link href="/privacy">Privacy Policy</Link>.</p>
    </section>
    <footer>EMOSMESIS AI · ACCOUNT ACCESS</footer>
  </main>;
}
