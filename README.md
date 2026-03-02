# Full Stack Next.js + Supabase Starter

## Project Description & Purpose

This project is a reusable starter template for building full-stack applications using:

- Next.js (App Router + TypeScript)
- Supabase (Auth, Database, Storage)
- Row Level Security (RLS)
- Database migrations
- Automated environment setup

It demonstrates a complete authentication system with:

- User signup / login / logout
- Automatic profile creation
- Profile editing
- Avatar upload via Supabase Storage
- Secure row-level database access

The goal is to provide a production-ready foundation for future projects.

---

## Prerequisites

Before running the project, install:

### Required Software

- Node.js >= 18
- npm
- Docker Desktop (required for local Supabase)
- Git

### Verify Install

```bash
node -v
docker --version

Docker must be running before starting Supabase.

Quick Start

Run the automated setup script:

chmod +x setup.sh
./setup.sh

The script will:

Install dependencies

Start local Supabase

Extract credentials

Generate .env.local

Run database migrations

After setup completes:

npm run dev

Visit:

http://localhost:3000
Manual Setup (Step-By-Step)

If you prefer manual setup:

1. Install Dependencies
npm install
2. Initialize Supabase
npx supabase start
3. Create Environment File

Copy credentials from:

npx supabase status

Create .env.local:

NEXT_PUBLIC_SUPABASE_URL=YOUR_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY

4. Run Migrations
npx supabase db reset
5. Start Development Server
npm run dev
Project Structure
app/
 ├── page.tsx           # Home page
 ├── layout.tsx        # Global layout + auth header
 ├── login/             # Login page
 ├── signup/             # Signup page
 └── profile/            # Protected profile page
      └── profile-form.tsx     # Profile + avatar upload form

components/
 ├── Header.tsx          # Auth-aware navigation
 ├── buttons.tsx

lib/
 └── supabase/
      ├── client.ts       # Browser client
      ├── client.ts       # Server client
      └── proxy.ts        # Auth token handling

supabase/
 ├── schemas/
 │    └── profiles.sql     # Declarative schema
 └── migrations/            # Generated migrations
How To Use This Starter For New Projects

To reuse:

Clone repository

Rename project

Update database schema inside:

supabase/schemas/

Run:

./setup.sh

Build new features on top

This starter already includes:

Authentication

Profile management

Secure DB policies

Storage integration

Migration workflow

Environment Variables

Required variables:

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

These are generated automatically by setup.sh.

Where They Come From

From:

npx supabase status

Stored inside .env.local.

Do NOT commit .env.local to Git.

Database Schema Overview
public.profiles

Stores user profile data.

Columns:

id → UUID, references auth.users(id)

email → Unique email

avatar_url → Image stored in Supabase Storage

created_at → Auto set on creation

updated_at → Auto updated on modification

Database Features

Row Level Security enabled

Policies:

Users can read their own profile

Users can update their own profile

Trigger:

Auto creates profile on user signup

Auto updates updated_at

Authentication Flow
Signup

User registers via /signup

Supabase creates entry in auth.users

Trigger automatically inserts into public.profiles

User is authenticated

Login

User logs in

Supabase validates credentials

Session cookie is created

Header updates automatically

Protected Routes

Routes like:

/profile

Check:

If session exists

Otherwise redirect to /login

Deployment Instructions
Production Supabase Project

Create project at:
https://supabase.com/dashboard

Copy:

Project URL

Project anon key

Update production environment variables:

In:

Vercel → Environment Variables

Or hosting platform of choice

Linking Production Database

Link project:

npx supabase link --project-ref YOUR_PROJECT_REF

Push migrations:

npx supabase db push
GitHub Actions Migration Workflow

To automate migrations:

1. Create .github/workflows/migrate.yml

Add a workflow that:

Installs Supabase CLI

Logs in using service role token

Runs supabase db push

2. Store Secrets In GitHub

Add:

SUPABASE_ACCESS_TOKEN

SUPABASE_PROJECT_REF

Under:

Settings → Secrets → Actions
Workflow Purpose

Whenever you push to main:

Migrations automatically apply to production

Troubleshooting
❌ Supabase Containers Show “Unhealthy”

Fix:

npx supabase stop
docker system prune -f
npx supabase start
❌ .env.local Not Created

Run:

rm -f .env.local
./setup.sh
❌ Auth Session Missing Error

Normal when:

User is not logged in

Server tries to fetch session

Ignore if logged out.

❌ Migration File Empty

That means:

Database already matches schema

No detected changes

Run:

npx supabase db reset
npx supabase db diff