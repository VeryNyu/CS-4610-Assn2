# Full Stack Next.js + Supabase Starter

## Project Description & Purpose

This project is a full-stack starter template built with:

- Next.js (App Router + TypeScript)
- Supabase (Authentication, Database, Storage)
- Row Level Security (RLS)
- Database migrations
- Automated environment setup

It demonstrates a secure authentication system with:

- User signup / signin / logout
- Automatic profile creation
- Profile editing
- Avatar upload via Supabase Storage
- Protected routes
- Database migration workflow

The goal is to provide a production-ready foundation for future web applications.

---

## Features

- ✅ Authentication (Email/Password)
- ✅ Automatic profile creation via database trigger
- ✅ Row Level Security policies
- ✅ Protected dashboard
- ✅ Profile editing
- ✅ Avatar image upload
- ✅ Storage bucket auto-creation
- ✅ Setup automation script
- ✅ Migration-based infrastructure

---

## Prerequisites

### Required Software

- Node.js ≥ 18
- npm
- Docker Desktop (required for local Supabase)
- Git

### Verify Installation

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

Run migrations

Then start the app:

npm run dev

Visit:

http://localhost:3000
Manual Setup
1. Install Dependencies
npm install
2. Start Supabase
npx supabase start
3. Create .env.local

Copy values from:

npx supabase status

Create:

NEXT_PUBLIC_SUPABASE_URL=YOUR_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
4. Run Migrations
npx supabase db reset
5. Start Development Server
npm run dev
Project Structure

app/
 ├── page.tsx
 ├── signin/
 ├── signup/
 ├── dashboard/        # Protected route
 └── profile/          # Profile editing

components/
 ├── Header.tsx
 ├── buttons.tsx
 └── profile-form.tsx

lib/
 └── supabase/
     ├── client.ts
     ├── server.ts
     └── proxy.ts

supabase/
 ├── schemas/
 │    └── profiles.sql
 └── migrations/
      └── generated migrations

Database Schema Overview
public.profiles

Stores user profile information.

Columns

id → UUID, references auth.users(id)

email → Unique

avatar_url → Image stored in Supabase Storage

created_at → Auto timestamp

updated_at → Auto updated via trigger

Database Features

Row Level Security enabled

Users can:

Read their own profile

Update their own profile

Insert their own profile

Automation

Triggers:

Automatically create profile when user signs up

Automatically update updated_at on modification

Authentication Flow
Signup

User registers

Supabase creates auth.users entry

Trigger creates matching public.profiles row

User is logged in

Signin

Credentials validated

Session cookie created

User gains access to protected routes

Dashboard (/dashboard)

Protected route that:

Redirects to /signin if not authenticated

Displays profile information

Shows avatar

Links to profile editing

Includes sign out button

This is the main authenticated user interface.

Storage (Avatar Upload)
Bucket

Bucket name:

avatars

Automatically created via migration.

Behavior

Users upload images

Image stored in bucket

Public URL saved to profiles.avatar_url

Image displayed in dashboard/profile

Bucket is recreated automatically on db reset.

Deployment Instructions
Production Supabase Project

Create project at:
https://supabase.com/dashboard

Copy:

Project URL

Anon key

Add environment variables in production hosting platform.

Link Production Database
npx supabase link --project-ref YOUR_PROJECT_REF

Push migrations:

npx supabase db push
GitHub Actions (Migration Automation)

To automate database migrations:

Create
.github/workflows/migrate.yml
Workflow Should:

Install Supabase CLI

Authenticate with service role token

Run:

supabase db push
Required GitHub Secrets

Add:

SUPABASE_ACCESS_TOKEN

SUPABASE_PROJECT_REF

Under:

Settings → Secrets → Actions

This ensures migrations deploy automatically.

Troubleshooting
Containers Unhealthy
npx supabase stop
docker system prune -f
npx supabase start