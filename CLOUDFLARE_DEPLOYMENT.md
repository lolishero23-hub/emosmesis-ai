# Cloudflare Workers deployment (₹0-only plan)

This repository is a Next.js App Router application configured for Cloudflare Workers through OpenNext. It uses middleware, server route handlers, Supabase sessions, and a server-side Workers AI endpoint. Do not deploy it as a plain static Pages site.

## Cost rule

- Use only the Cloudflare Workers Free plan and free-tier services.
- Do not add a payment method, activate a paid plan, create a paid subscription, or enable paid add-ons.
- Stop if Cloudflare asks for an upgrade or payment details.
- Workers AI includes 10,000 Neurons per account per day at no charge. On Workers Free, requests fail after the daily allowance is exhausted. If the account is changed to Workers Paid, usage above the allowance can be billed.
- Do not run repeated AI tests; inference uses the account's shared daily allowance.

## Current deployment blocker

The Cloudflare account connection can read the account, but it did not have permission to read billing/subscription details. No Pages project, custom domain, or Worker was found during the last read-only inspection. Therefore the account's billing status is not verified and deployment must wait.

A parent/guardian should review the Cloudflare dashboard directly and confirm the account is on the Free plan before deployment. Do not grant Billing Write permission just to perform this check.

## Runtime and AI setup

The project now contains:
- OpenNext Cloudflare adapter and Wrangler configuration.
- A Workers AI binding named AI in wrangler.jsonc.
- A server-side chat endpoint using the multilingual GLM-4.7-Flash model.
- No OpenAI API dependency, API key, or paid inference provider.

Official references:
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/

## Local checks

1. Use Node.js 20.9 or later.
2. Run npm install.
3. Configure Supabase public URL and anon key in a local environment file.
4. Run npm run build for the Next.js build.
5. Run npm run cf:build for the OpenNext Worker build.
6. Run npm run preview only when you are ready to use Cloudflare's local Workers runtime. AI inference may consume the daily free allocation.

Do not deploy until the Cloudflare build and Workers-runtime preview pass and all environment variables are configured securely.

## Supabase and privacy

Supabase authentication needs a Supabase project. Keep its free-tier usage within current limits and have a parent/guardian supervise account setup. Never commit secrets or paste them into chat. The account approval flag is not itself a verifiable parental-consent process; keep accounts unapproved until an appropriate process is genuinely implemented and verified.

## Release checklist

- [ ] Parent/guardian confirms Cloudflare account billing status and Free plan.
- [ ] No payment method or paid subscription is activated.
- [ ] Next.js build and OpenNext Worker build pass.
- [ ] Supabase free-tier limits and age/guardian-consent process are reviewed.
- [ ] Workers AI binding is present and the Free plan is confirmed.
- [ ] Secrets are added only in provider secret settings.
- [ ] Public privacy/terms documents are reviewed and operator contact details are completed.
- [ ] Deploy only after all checks pass.

If any step requires payment, stop. The project is not yet deployed.
