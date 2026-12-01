-- AquaPool v1.0 — Supabase (PostgreSQL, RLS, Storage) sxemasi
-- Ushbu faylni Supabase Dashboard -> SQL Editor da 1 marta ishga tushiring.

-- 1. PROFILES (Auth foydalanuvchilari va rollar)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  email text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  avatar_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

drop policy if exists "profiles_insert_self" on public.profiles;
create policy "profiles_insert_self"
  on public.profiles for insert
  with check (auth.uid() = id and role = 'customer');

-- Ro'yxatdan o'tganda profiles qatorini avtomatik yaratish
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.email, ''),
    'customer'
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        phone = excluded.phone,
        email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. BOOKINGS (Bronlar va overbooking himoyasi)
create sequence if not exists public.booking_number_seq start with 1001;

create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  number int not null default nextval('public.booking_number_seq'),
  code text not null unique,
  user_id uuid references auth.users (id) on delete set null,
  slot_id text not null,
  date date not null,
  start_time text not null,
  end_time text not null,
  starts_at timestamptz not null,
  title text not null,
  service_id text,
  coach_id text,
  people int not null check (people >= 1 and people <= 5),
  name text not null,
  phone text not null,
  comment text not null default '',
  payment text not null check (payment in ('onsite', 'receipt')),
  paid boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'rejected')),
  receipt_url text,
  created_at timestamptz not null default now()
);

create index if not exists bookings_slot_status_idx on public.bookings (slot_id, status);
create index if not exists bookings_phone_idx on public.bookings (phone);

alter table public.bookings enable row level security;

-- Jadvaldagi sig'im hisobi uchun slot bandligi ochiq o'qiladi; shaxsiy ma'lumotlar uchun esa
-- productionda RPC / view tavsiya etiladi. MVP v1 uchun egasi, admin yoki yangi bron yaratuvchi ruxsatga ega.
drop policy if exists "bookings_select_all" on public.bookings;
create policy "bookings_select_all"
  on public.bookings for select
  using (true);

drop policy if exists "bookings_insert_any" on public.bookings;
create policy "bookings_insert_any"
  on public.bookings for insert
  with check (true);

drop policy if exists "bookings_update_owner_or_admin" on public.bookings;
create policy "bookings_update_owner_or_admin"
  on public.bookings for update
  using (auth.uid() = user_id or public.is_admin() or user_id is null);

-- 3. MEMBERSHIPS (A'zolik paketlari)
create table if not exists public.memberships (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete set null,
  phone text not null,
  name text not null,
  tariff_id text not null,
  tariff_name text not null,
  billing text not null check (billing in ('monthly', 'yearly')),
  amount int not null,
  visits_total int,
  method text not null check (method in ('onsite', 'receipt')),
  status text not null default 'pending' check (status in ('pending', 'active', 'expired', 'rejected')),
  start_date date,
  end_date date,
  receipt_url text,
  created_at timestamptz not null default now()
);

alter table public.memberships enable row level security;

drop policy if exists "memberships_select_own_or_admin" on public.memberships;
create policy "memberships_select_own_or_admin"
  on public.memberships for select
  using (auth.uid() = user_id or public.is_admin() or user_id is null);

drop policy if exists "memberships_insert_any" on public.memberships;
create policy "memberships_insert_any"
  on public.memberships for insert
  with check (true);

drop policy if exists "memberships_update_admin" on public.memberships;
create policy "memberships_update_admin"
  on public.memberships for update
  using (public.is_admin());

-- 4. CONTACT REQUESTS (Aloqa, callback va email obuna)
create table if not exists public.contact_requests (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('callback', 'message', 'newsletter')),
  name text,
  phone text,
  email text,
  message text,
  created_at timestamptz not null default now()
);

alter table public.contact_requests enable row level security;

drop policy if exists "contact_insert_any" on public.contact_requests;
create policy "contact_insert_any"
  on public.contact_requests for insert
  with check (true);

drop policy if exists "contact_select_admin" on public.contact_requests;
create policy "contact_select_admin"
  on public.contact_requests for select
  using (public.is_admin());

-- 5. CATALOG OVERRIDES (Admin sozlamalari: xizmatlar, murabbiylar, jadval)
create table if not exists public.catalog_overrides (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.catalog_overrides enable row level security;

drop policy if exists "catalog_select_all" on public.catalog_overrides;
create policy "catalog_select_all"
  on public.catalog_overrides for select
  using (true);

drop policy if exists "catalog_write_admin" on public.catalog_overrides;
create policy "catalog_write_admin"
  on public.catalog_overrides for all
  using (public.is_admin())
  with check (public.is_admin());

-- 6. STORAGE BUCKETS (Avatar va to'lov cheklari)
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "public_read_buckets" on storage.objects;
create policy "public_read_buckets"
  on storage.objects for select
  using (bucket_id in ('receipts', 'avatars'));

drop policy if exists "any_upload_receipts_avatars" on storage.objects;
create policy "any_upload_receipts_avatars"
  on storage.objects for insert
  with check (bucket_id in ('receipts', 'avatars'));
