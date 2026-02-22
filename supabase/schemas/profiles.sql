-- Profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,

  email text unique not null,
  full_name text,

  avatar_url text,

  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Automatically update updated_at on row modification
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at
before update on public.profiles
for each row
execute function public.update_updated_at_column();

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Enable RLS
alter table public.profiles enable row level security;

-- Allow users to read their own profile
create policy "Users can view own profile"
on public.profiles
for select
using (auth.uid() = id);

-- Allow users to update their own profile
create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id);

-- Allow users to insert their own profile
create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = id);