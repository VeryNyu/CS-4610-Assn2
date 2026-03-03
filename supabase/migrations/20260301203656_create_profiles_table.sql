create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  avatar_url text,
  email text unique not null,

  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
