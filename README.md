# JobsNotif

**Opportunities find their way to you.**

JobsNotif is a beta job notification platform designed to help job seekers discover relevant vacancies and submit their application documents.

Instead of repeatedly searching for opportunities, applicants can register their job interests once and receive matching vacancy notifications through Telegram.

## Project Overview

JobsNotif connects job seekers and companies through a job discovery and application workflow.

### For Job Seekers
- Register and manage job-seeking interests.
- Receive relevant job notifications through Telegram.
- Browse available vacancies and view job details.
- Submit job applications with a CV in PDF format.
- Complete Telegram account activation.

### For Companies
- Access company-related pages.
- Create and manage job listings.
- View submitted applications and candidate information.
- Access application documents through protected routes.

## How It Works

1. An applicant registers and provides their job interests.
2. The system stores the applicant's registration information.
3. The applicant activates their account through Telegram.
4. The notification process matches available vacancies against applicant interests.
5. Matching opportunities are delivered through Telegram.
6. Applicants open a vacancy and submit their application and CV.
7. Companies can review applications through their management interface.

## Technology Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase
- Telegram Bot API
- PDF processing with pdf-parse

## Project Structure

```text
app/
  api/
    applications/
    candidates/
    manager/
    service-scopes/
    telegram/
  auto-find-jobs/
  business-profile/
  create-job/
  detail/
  jobs/
  login/
  manager/
  register/
  page.tsx

data/
  job_available.json
  job_description_dataset.json
  service_knowledge.json.

lib/
  supabase.ts
  supabase-admin.ts
  service-scope-engine.ts

scripts/
```

## Local Development

Requirements:
- Node.js
- npm
- Supabase project

Install dependencies:

```bash
npm ci
```

Create a `.env.local` file and configure the required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

TELEGRAM_BOT_TOKEN=
TELEGRAM_WEBHOOK_SECRET=
CRON_SECRET=
```

Never commit `.env.local` or expose service-role credentials.

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

## Telegram Integration

Telegram is used for account activation and job notifications.

The webhook endpoint is:

```text
POST /api/telegram/webhook
```

The webhook validates Telegram's secret token before processing incoming updates.

The bot is designed for activation and notifications, not as a conversational chatbot.

## Application Security

The project includes server-side Supabase access, protected management routes, Telegram webhook verification, and application submission validation.

Application document uploads use PDF validation and a file-size limit.

## Current Status

**Beta — Active Development**

JobsNotif is an independently developed project. Features and integrations are still being refined.

Some administrative interface elements are demonstrative UI and should not be interpreted as live operational monitoring or financial reporting.

---

Built with Next.js, TypeScript, Supabase, and Telegram.
