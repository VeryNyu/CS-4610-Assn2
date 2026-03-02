-- supabase/schemas/profiles.sql
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  avatar_url text,
  email text unique not null,

  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies
create policy "Users can view own profile"
on public.profiles
for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = id);

-- Create Triggers
create or replace function public.handle_new_user()
returns trigger
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create or replace function public.handle_update()
returns trigger
as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Attach Triggers
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

create trigger set_updated_at
before update on public.profiles
for each row
execute function public.handle_update();