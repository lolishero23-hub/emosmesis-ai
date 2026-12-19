# Supabase authentication setup

1. A responsible adult/operator creates and owns the Supabase project. Do not share passwords or secret keys in chat or commit them to GitHub.
2. Add the public project URL and publishable/anon key to the hosting provider as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. These are public client configuration values; never expose the service-role key.
3. Enable email/password authentication and email confirmation in Supabase Auth. Add the exact production `/auth` callback URL to the redirect allow-list; password recovery also returns to `/auth` and allows the user to set a new password.
4. Configure SMTP for reliable email verification before public launch. Set appropriate password and abuse protections in Supabase.
5. New accounts are deliberately denied app access unless the trusted operator sets the user's **app_metadata** field `access_approved: true` after completing the applicable age and guardian-consent verification process. Do not set this flag merely because a user types a parent email or checks a box.
6. For under-18 users in India, get qualified advice on DPDP Act/Rules applicability and implement a compliant verifiable parental-consent process, age assurance, notices, rights handling, security and retention before enabling access. This repository does not implement identity verification or a complete parental consent workflow. Keep access disabled until it is genuinely implemented and reviewed.
7. Use Row Level Security on every database table if one is added. Never use the service-role key in the browser.

## Required hosting variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY` (server only)
- `OPENAI_MODEL` (server only)

This setup provides email/password authentication and a server-enforced approval gate. It is not, by itself, a legal compliance certification.
