# Cloudflare Workers deployment (₹0-only plan)

This repository is a Next.js App Router application. Do not deploy it as a plain static Pages site: it uses middleware, server route handlers, Supabase sessions, and a server-side AI endpoint.

## Cost rule

- Use only the Cloudflare Workers Free plan and free-tier services.
- Do not add a payment method, activate a paid plan, create a paid subscription, or enable paid add-ons.
- Stop if Cloudflare asks for an upgrade or payment details.
- A free plan has quotas, not unlimited usage. When a quota is reached, the app may stop responding until the quota resets.
- AI inference is a separate cost question. The current OpenAI API integration is not free and must remain disabled until a genuinely free provider/allowance is verified. A ChatGPT subscription does not pay for API calls.

## Current deployment blocker

The Cloudflare account connection can read the account, but it did not have permission to read billing/subscription details. No Pages project, custom domain, or Worker was found during the last read-only inspection. Therefore the account's billing status is not verified and deployment must wait.

A parent/guardian should review the Cloudflare dashboard directly and confirm the account is on the Free plan before any deployment. Do not grant Billing Write permission just to perform this check.

## Runtime target

Use Cloudflare Workers with the OpenNext adapter for this existing Next.js app. Cloudflare's current documentation recommends vinext for new Next.js applications, while OpenNext is a documented path for existing Next.js apps. This repository should not be migrated blindly: run compatibility checks and a local Workers-runtime preview first.

Official setup reference:
https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/

The documented OpenNext setup requires:
1. `@opennextjs/cloudflare` and `wrangler` development dependencies.
2. A Wrangler config with `main: ".open-next/worker.js"`, `nodejs_compat`, and the generated `.open-next/assets` directory.
3. `open-next.config.ts` using `defineCloudflareConfig()`.
4. A successful local OpenNext build and Workers-runtime preview before deployment.

Do not deploy until the compatibility preview passes and all environment variables are configured securely in the hosting dashboard.

## Required secrets and services

The existing chat endpoint uses the OpenAI API and therefore can incur usage charges. Do not configure an OpenAI API key under a ₹0-only requirement. First replace that integration with a verified no-cost provider or a clearly disabled AI endpoint; never fake AI responses.

Supabase authentication also needs a Supabase project. Keep its free-tier usage within its current limits and have a parent/guardian supervise account setup. Never commit secrets or paste them into chat.

## Release checklist

- [ ] Parent/guardian confirms Cloudflare account billing status and Free plan.
- [ ] No payment method or paid subscription is activated.
- [ ] OpenNext compatibility check and local Workers preview pass.
- [ ] Supabase free-tier limits and age/guardian-consent process are reviewed.
- [ ] AI endpoint uses a verified no-cost service, or remains disabled.
- [ ] Secrets are added only in provider secret settings.
- [ ] Public privacy/terms documents are reviewed and operator contact details are completed.
- [ ] Deploy only after all checks pass.

If any step requires payment, stop. The project is not yet deployed.
