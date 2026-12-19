import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function PendingApprovalPage() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  return <main className="auth-page"><header><Link className="auth-brand" href="/">E / EMOSMESIS</Link><form action="/api/auth/signout" method="post"><button className="text-button">Sign out</button></form></header><section className="auth-card"><p className="eyebrow">ACCOUNT REVIEW</p><h1>Approval required.</h1><p className="auth-subtitle">Your email is {user?.email ? "verified or signed in" : "not signed in"}, but this account does not yet have permission to use the AI workspace.</p><div className="guardian-notice"><strong>Why is access restricted?</strong><p>Emosmesis is designed to apply an approval check before access. For users under 18, the operator must complete a legally appropriate, verifiable parent or guardian consent process where required. No self-declared checkbox is accepted as proof.</p><p>The operator must verify the process outside this page and then grant approval through trusted server-side account administration.</p></div><p className="auth-legal">Do not send identity documents, passwords, or sensitive information through chat or public issue trackers.</p><Link className="auth-submit auth-link-button" href="/auth">Return to account</Link></section><footer>EMOSMESIS AI · RESTRICTED UNTIL APPROVED</footer></main>;
}
