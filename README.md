# Next.js + Supabase Starter (App Router, TypeScript)

A production-ready starter template combining Next.js (App Router) with Supabase (Auth, Postgres, Storage). This project is designed to provide a secure, schema-first foundation with migrations, Row Level Security (RLS), and reproducible local development using Docker.

---

# Project Purpose

This starter app establishes:

- Secure authentication with Supabase Auth
- A protected `profiles` table linked to `auth.users`
- Row Level Security (RLS) policies
- Automatic profile creation via database trigger
- Migration-based schema versioning
- Local-first development workflow

It is intended to be reused as a base for future full-stack projects.

---

# Prerequisites

Before running this project, ensure you have:

- Node.js (v18+ recommended)
- npm or pnpm
- Docker Desktop (required for local Supabase)
- Supabase CLI (`npm install -g supabase` optional but recommended)

Verify installations:

```
node -v
docker -v
npx supabase --version
```

---

# Quick Start (Automated Setup)

1. Clone the repository
2. Install dependencies

```
npm install
```

3. Start Supabase locally

```
npx supabase start
```

4. Reset database (build from migrations)

```
npx supabase db reset
```

5. Create `.env.local` using values from:

```
npx supabase status
```

6. Start development server

```
npm run dev
```

---

# Manual Setup (Step-by-Step)

## 1. Initialize Supabase (if starting fresh)

```
npx supabase init
```

## 2. Start Local Services

```
npx supabase start
```

## 3. Apply Migrations

```
npx supabase db reset
```

## 4. Generate New Migration After Schema Changes

```
npx supabase db diff --file <migration_name>
npx supabase migration up
```

---

# Project Structure

```
app/                     # Next.js App Router pages
lib/supabase/            # Supabase client utilities (server + browser)
middleware.ts            # Session refresh + route protection
supabase/
  config.toml            # Local Supabase configuration
  migrations/            # Versioned database migrations
  schemas/               # Declarative SQL schema definitions
```

---

# Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Production environments will also require:

```
SUPABASE_SERVICE_ROLE_KEY= (if using server-side admin actions)
```

Never commit `.env.local`.

---

# Database Schema Overview

## `profiles` Table

- `id` (UUID, primary key, references `auth.users(id)`)
- `email`
- `updated_at`

### Security

- Row Level Security (RLS) enabled
- Users can read/update only their own profile
- No unrestricted access

### Auto Profile Trigger

A PostgreSQL trigger automatically inserts a row into `profiles` when a new user is created in `auth.users`.

This ensures database integrity without frontend logic.

---

# Authentication Flow

1. User signs up via Supabase Auth
2. Row created in `auth.users`
3. Database trigger inserts matching row in `profiles`
4. Middleware refreshes session tokens
5. Protected routes validate authenticated sessions

Security is enforced at the database level via RLS.

---

# Using This Starter for New Projects

1. Clone repository
2. Rename project
3. Update environment variables
4. Modify `profiles` schema as needed
5. Generate migrations for any schema changes
6. Build application features on top of secured base

Core principle: modify schema first, then generate migrations.

---

# Deployment Documentation

## 1. Create Production Supabase Project

- Create a new project on Supabase dashboard
- Retrieve:
  - Project URL
  - Anon public key
  - Service role key (if needed)

## 2. Push Migrations to Production

Login:

```
npx supabase login
```

Link project:

```
npx supabase link --project-ref <project_id>
```

Push migrations:

```
npx supabase db push
```

## 3. Deploy Frontend (Example: Vercel)

- Import GitHub repository into Vercel
- Add environment variables:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
  - SUPABASE_SERVICE_ROLE_KEY (if required)

Redeploy after saving variables.

## 4. Link Production Database

Ensure the production project has:

- Same migrations applied
- RLS enabled
- Trigger present

Never manually edit production schema outside migrations.

## Platform Considerations

- Environment variables must be set in hosting dashboard
- Do not expose service role key to browser
- Ensure Node.js runtime compatibility
- Enable secure HTTPS-only cookies in production

---

# GitHub Actions (Migration Workflow)

Recommended workflow:

1. On pull request:
   - Run lint + type check
2. On merge to main:
   - Install Supabase CLI
   - Authenticate using stored `SUPABASE_ACCESS_TOKEN`
   - Run `supabase db push`

Secrets required in GitHub repository settings:

- SUPABASE_ACCESS_TOKEN
- SUPABASE_PROJECT_REF

This ensures schema changes are automatically deployed.

---

# Troubleshooting

## "UNRESTRICTED" Label in Table Editor

Ensure RLS is enabled and policies are created.

## 502 Error During `db reset`

- Restart Docker
- Run `npx supabase stop`
- Run `npx supabase start`

## "Access token not provided"

Run:

```
npx supabase login
```

## Trigger Not Working

- Confirm function exists
- Confirm trigger exists
- Ensure migration was applied

---

# Current Status

✔ Local Supabase configured
✔ Profiles table created
✔ RLS enabled
✔ Auto profile trigger implemented
✔ Migration-based schema
✔ Clean repository structure

The backend foundation is complete and production-deployable.

