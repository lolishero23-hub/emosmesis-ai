# Emosmesis AI

A minimal black-and-white AI workspace for chat, planning, research support, and coding help.

## Stack

- Next.js App Router
- React and TypeScript
- OpenAI Responses API (server-side only)

## Run locally

1. Install Node.js 20.9 or later.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add an API key to `OPENAI_API_KEY` and choose a model available to your API project in `OPENAI_MODEL`.
5. Start with `npm run dev` and open http://localhost:3000.

Never put an API key in client-side code or commit it to GitHub. API usage is billed separately from a ChatGPT subscription. A trusted adult should manage the API account, billing, hosting, and public launch.

## What works

- Real server-side AI replies when a valid API key and model are configured.
- Chat, Planner, Research-support, and Coding modes.
- Conversation context is held in the browser tab and sent with each request; it is not saved by this app to a database.
- The API route limits message size and conversation length and requests non-stored Responses API output.

## Honest limitations

- Research mode does not browse the live web or provide verified citations.
- No login, persistent memory, reminders, code execution, analytics, or advertising are implemented.
- This starter does not include production rate limiting, bot protection, account controls, or a verified parental-consent system. Do not launch it as a public service until these controls and the legal documents are reviewed and completed.
- The Privacy Policy and Terms are drafts with required operator/contact details still to be completed.

## Deploy

Deploy the Next.js project to a supported Node.js hosting provider. Configure `OPENAI_API_KEY` and `OPENAI_MODEL` as server-side environment variables in the host dashboard. Do not expose the key with a `NEXT_PUBLIC_` variable.

Before sharing publicly, a responsible adult/operator must review provider terms, costs, abuse controls, data retention, security, child-safety requirements, DPDP obligations, and the privacy/contact details.

## Legal and privacy

See [Privacy Policy](./app/privacy/page.tsx) and [Terms & Conditions](./app/terms/page.tsx). These are project drafts, not legal advice or a compliance certification.
