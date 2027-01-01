# MMV Medical

**Dental tourism & patient coordination platform** — international patient intake, treatment journey coordination, and provider readiness, built with Next.js, TypeScript and Supabase.

🌐 **Live demo:** https://mmv-medical.vercel.app

MMV Medical helps international patients plan dental treatment abroad: structured intake, coordinator-managed communication, and evidence-gated provider readiness — with strict safety boundaries (no AI clinical decisions, no final prices without human/clinical review, no patient data exposed to external agents).

## ✨ Features

- Patient lead intake & coordination workflows
- Provider & compliance readiness register with evidence gates (credentials, licensing, clinical governance, privacy)
- Role-based dashboards for coordinators and operations
- Supabase-backed data layer with Row Level Security
- Portfolio-standard workflow governance & evaluation (see [docs/workflow-governance.md](docs/workflow-governance.md))

## 🧰 Tech stack

Next.js · React · TypeScript · Tailwind CSS · Supabase (PostgreSQL, Auth, RLS) · Vercel

## 🚀 Getting started

```bash
git clone https://github.com/yarednegatuassefa-coder/mmv-medical.git
cd mmv-medical
npm install
cp .env.example .env.local   # add your Supabase keys
npm run dev                  # http://localhost:3000
```

See [docs/SETUP.md](docs/SETUP.md) for full setup and validation steps.

## 🔒 Safety & governance

- No clinical decisions or diagnosis by AI.
- No final treatment prices or plans without appropriate human/clinical review.
- No patient-facing messages or CRM writes without the required approval gate.
- Never expose patient identifiers or health details to external agents or telemetry — synthetic fixtures only for testing.

Read [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md) and the [governance notes](docs/governance.md) before patient-related work.

## 📄 License

MIT — see [LICENSE](LICENSE).
