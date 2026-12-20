# Emosmesis AI

A minimal black-and-white AI workspace for chat, planning, research support and coding help.

## Stack
- Next.js App Router, React and TypeScript
- Cloudflare Workers with the OpenNext adapter
- Cloudflare Workers AI (GLM-4.7-Flash) for real server-side responses
- Supabase Auth with server-enforced access approval

## Local setup
1. Use Node.js 20.9 or later.
2. Run npm install.
3. Copy .env.example to .env.local.
4. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY for the Supabase project.
5. Run npm run dev for the Next.js development server.
6. Run npm run preview to build and preview in the Cloudflare Workers runtime.

Workers AI calls use Cloudflare's AI binding. Inference consumes the account's Workers AI daily allocation; do not run repeated tests unnecessarily. Do not add a payment method or upgrade the account. On Workers Free, inference requests fail after the included 10,000-Neuron daily allowance is exhausted. If the account is ever changed to a paid Workers plan, usage above the allowance can be billable.

## Features
- Real AI responses through Cloudflare Workers AI; no OpenAI API key is used.
- Chat, Planner, Research-support and Coding modes.
- Supabase email/password authentication.
- Server-enforced approval gate: new accounts cannot use the workspace until a trusted operator approves access.
- Conversation context is held in the browser tab; this app does not intentionally store chat transcripts.
- Request validation, body/message limits, origin checks, per-account best-effort rate limiting and non-stored AI inference.
- Security headers, dependency audit and CI type/build checks.

## Important limitations
- Research mode does not browse the live web or provide verified citations.
- No persistent chat history, reminders, code execution or analytics are implemented.
- Workers AI's free daily allocation is limited and shared at the Cloudflare account level. The application does not purchase additional capacity; inference may stop until the daily reset.
- In-memory rate limiting is best-effort and does not replace a shared production rate limiter, bot protection or abuse monitoring.
- The approval flag is not age verification or a verifiable parental-consent process. The project is not ready for unrestricted under-18 access.
- Privacy Policy and Terms are drafts and require responsible-operator details and qualified legal review.

## Supabase setup
See supabase/README.md. Never expose a Supabase service-role key. Configure email confirmation and the exact redirect URL. Keep accounts unapproved until the applicable consent and safety process is genuinely implemented and verified.

## Cloudflare deployment
The project is configured for Cloudflare Workers using OpenNext. See CLOUDFLARE_DEPLOYMENT.md and the official Cloudflare OpenNext guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/.

A responsible adult/operator must confirm the account remains on the Free plan, configure Supabase settings, review the applicable child-safety and privacy obligations, and verify the Workers AI binding before deployment. Do not add a payment method, enable a paid plan, or commit secrets. Stop if the dashboard asks for payment or an upgrade.
