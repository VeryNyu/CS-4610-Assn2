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