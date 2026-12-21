# Competitor scraper security configuration

The competitor scraper is a privileged scheduled route. It must remain disabled until all required variables are configured in the production environment.

## Required environment variables

- `CRON_SECRET`: a random secret of at least 16 characters. Vercel Cron sends it as `Authorization: Bearer <CRON_SECRET>`; do not put it in a URL, query string, or log.
- `COMPETITOR_ALLOWED_HOSTS`: comma-separated exact hostnames approved for public competitor research, for example `www.example-clinic.com,example-clinic.org`. Hostnames only: no scheme, path, wildcard or port. Each database website URL must use HTTPS and match one exact hostname.
- `LITELLM_PROXY_URL`: HTTPS base URL for the approved model gateway. Localhost, private hostnames, IP literals, credentials, query strings and fragments are rejected.
- `LITELLM_PROXY_MASTER_KEY`: server-side gateway credential. Never expose it to browser code or logs.
- Existing Supabase URL and service-role key remain server-only.

If any required setting is absent or invalid, the route returns 503 and performs no scraping or model call.

## Request and response controls

- Cron authentication is checked with a constant-time bearer-token comparison.
- Website redirects are rejected; only exact allowlisted HTTPS hosts are fetched.
- Website response bodies are streamed with a 512 KiB cap and an 8-second timeout.
- Model responses are streamed with a 64 KiB cap and a 20-second timeout.
- HTML is reduced to bounded text; webpage instructions are treated as untrusted input.
- Model output is validated against a fixed treatment-key allowlist, integer price bounds and a maximum of 20 rows per clinic before any insert.
- Errors do not return provider messages, database details, secrets or raw webpage content.

## Operational note

This route stores extracted competitor intelligence. It does not process patient records. Human review of extracted prices remains necessary before using them as commercial or clinical claims. Do not add patient or customer data to the scraper's prompts.
