# Emosmesis AI

A minimal black-and-white AI workspace for chat, planning, research support and coding help.

## Stack
- Next.js App Router, React and TypeScript
- OpenAI Responses API (server-side only)
- Supabase Auth with server-enforced access approval

## Local setup
1. Use Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `OPENAI_API_KEY` and optionally `OPENAI_MODEL`.
5. Start with `npm run dev` and open http://localhost:3000.

Never put secrets in client-side code or commit them to GitHub. API usage is billed separately from a ChatGPT subscription. A responsible adult should own and supervise hosting, billing, provider accounts and public launch.

## Features
- Real server-side AI responses when configured with a valid provider key and model.
- Chat, Planner, Research-support and Coding modes.
- Supabase email/password authentication.
- Server-enforced approval gate: new accounts cannot use the workspace until a trusted operator approves access.
- Conversation context is held in the browser tab; this app does not intentionally store chat transcripts.
- Request validation, body/message limits, origin checks, per-account best-effort rate limiting, provider timeout and non-stored Responses API requests.
- Security headers, dependency audit and CI type/build checks.

## Important limitations
- Research mode does not browse the live web or provide verified citations.
- No persistent chat history, reminders, code execution or analytics are implemented.
- In-memory rate limiting is best-effort and does not replace a shared production rate limiter, bot protection or abuse monitoring.
- The approval flag is not age verification or a verifiable parental-consent process. The project is not ready for unrestricted under-18 access.
- Privacy Policy and Terms are drafts and require responsible-operator details and qualified legal review.

## Supabase setup
See [supabase/README.md](./supabase/README.md). Never expose a Supabase service-role key. Configure email confirmation and the exact redirect URL. Keep accounts unapproved until the applicable consent and safety process is genuinely implemented and verified.

## Deployment checklist
A responsible adult/operator must configure all environment variables on the hosting provider, configure Supabase email/redirect settings, add a shared rate limiter and bot protection, review provider retention and costs, complete legal/contact/grievance documents, and verify applicable child-safety and privacy obligations. Do not publish API keys or secrets.
