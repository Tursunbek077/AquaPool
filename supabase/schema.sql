-- AquaPool v1.0 — Xavfsizligi kuchaytirilgan Supabase (PostgreSQL, RLS, RPC, Storage) sxemasi
-- Supabase Dashboard -> SQL Editor da ishga tushiring.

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

-- 2. BOOKINGS (Bronlar va overbooking'dan atomik himoya)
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
  telegram_notified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.bookings add column if not exists telegram_notified boolean not null default false;

create index if not exists bookings_slot_status_idx on public.bookings (slot_id, status);
create index if not exists bookings_phone_idx on public.bookings (phone);
create index if not exists bookings_user_idx on public.bookings (user_id);

alter table public.bookings enable row level security;

-- QAT'IY RLS: faqat bron egasi va admin ko'radi (shaxsiy ma'lumotlar begonalarga yopiq!)
drop policy if exists "bookings_select_all" on public.bookings;
drop policy if exists "bookings_select_own_or_admin" on public.bookings;
create policy "bookings_select_own_or_admin"
  on public.bookings for select
  using (auth.uid() = user_id or public.is_admin());

-- To'g'ridan-to'g'ri insert faqat admin uchun; mijozlar create_booking_safe() RPC orqali yaratadi
drop policy if exists "bookings_insert_any" on public.bookings;
drop policy if exists "bookings_insert_admin_only" on public.bookings;
create policy "bookings_insert_admin_only"
  on public.bookings for insert
  with check (public.is_admin());

-- Mijoz faqat O'Z bronini va faqat 'cancelled' ga o'zgartira oladi; tasdiq/rad/to'lov faqat admin uchun
drop policy if exists "bookings_update_owner_or_admin" on public.bookings;
drop policy if exists "bookings_update_admin" on public.bookings;
create policy "bookings_update_admin"
  on public.bookings for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "bookings_cancel_own" on public.bookings;
create policy "bookings_cancel_own"
  on public.bookings for update
  using (auth.uid() = user_id and status in ('pending', 'confirmed'))
  with check (
    auth.uid() = user_id
    and status = 'cancelled'
    and paid = (select b.paid from public.bookings b where b.id = id)
  );

-- Jadvaldagi bo'sh joylar soni uchun PII siz ochiq RPC (ism/telefon ko'rinmaydi)
create or replace function public.get_slot_occupancy()
returns table (slot_id text, booked int)
language sql
security definer
set search_path = public
as $$
  select b.slot_id, coalesce(sum(b.people), 0)::int as booked
  from public.bookings b
  where b.status in ('pending', 'confirmed')
  group by b.slot_id;
$$;

revoke all on function public.get_slot_occupancy() from public;
grant execute on function public.get_slot_occupancy() to anon, authenticated;

-- Overbooking race-condition dan himoyalangan atomik bron yaratish RPC si
create or replace function public.create_booking_safe(
  p_code text,
  p_slot_id text,
  p_date date,
  p_start_time text,
  p_end_time text,
  p_starts_at timestamptz,
  p_title text,
  p_service_id text,
  p_coach_id text,
  p_people int,
  p_name text,
  p_phone text,
  p_comment text,
  p_payment text,
  p_max_capacity int,
  p_base_booked int default 0
)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_active_booked int;
  v_phone_digits text;
  v_created public.bookings;
begin
  if p_people is null or p_people < 1 or p_people > 5 then
    raise exception 'PEOPLE: Kishilar soni 1 dan 5 gacha bo''lishi kerak';
  end if;
  if p_payment not in ('onsite', 'receipt') then
    raise exception 'PAYMENT: Noto''g''ri to''lov usuli';
  end if;
  if p_starts_at <= now() then
    raise exception 'PAST: Bu mashg''ulot vaqti allaqachon o''tib ketgan';
  end if;

  -- Bitta slotga bir vaqtda kirgan so'rovlarni ketma-ketlashtirish (overbooking himoyasi)
  perform pg_advisory_xact_lock(hashtext(p_slot_id));

  v_phone_digits := regexp_replace(coalesce(p_phone, ''), '\D', '', 'g');

  if exists (
    select 1 from public.bookings b
    where b.slot_id = p_slot_id
      and b.status in ('pending', 'confirmed')
      and regexp_replace(b.phone, '\D', '', 'g') = v_phone_digits
  ) then
    raise exception 'DUPLICATE: Siz bu mashg''ulotga allaqachon bron qilgansiz';
  end if;

  select coalesce(sum(b.people), 0)::int
  into v_active_booked
  from public.bookings b
  where b.slot_id = p_slot_id
    and b.status in ('pending', 'confirmed');

  if (coalesce(p_base_booked, 0) + v_active_booked + p_people) > p_max_capacity then
    raise exception 'FULL: Bu mashg''ulotda yetarli bo''sh joy qolmadi';
  end if;

  insert into public.bookings (
    code, user_id, slot_id, date, start_time, end_time, starts_at,
    title, service_id, coach_id, people, name, phone, comment, payment, status, paid
  )
  values (
    p_code, auth.uid(), p_slot_id, p_date, p_start_time, p_end_time, p_starts_at,
    p_title, p_service_id, p_coach_id, p_people, trim(p_name), p_phone, coalesce(trim(p_comment), ''),
    p_payment, 'pending', false
  )
  returning * into v_created;

  return v_created;
end;
$$;

revoke all on function public.create_booking_safe(text, text, date, text, text, timestamptz, text, text, text, int, text, text, text, text, int, int) from public;
grant execute on function public.create_booking_safe(text, text, date, text, text, timestamptz, text, text, text, int, text, text, text, text, int, int) to anon, authenticated;

-- 3. MEMBERSHIPS (A'zolik paketlari — qat'iy RLS)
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
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "memberships_insert_any" on public.memberships;
drop policy if exists "memberships_insert_own_or_admin" on public.memberships;
create policy "memberships_insert_own_or_admin"
  on public.memberships for insert
  with check (
    public.is_admin()
    or (auth.uid() is not null and auth.uid() = user_id and status = 'pending')
  );

drop policy if exists "memberships_update_admin" on public.memberships;
create policy "memberships_update_admin"
  on public.memberships for update
  using (public.is_admin())
  with check (public.is_admin());

-- 4. CONTACT REQUESTS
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

-- 5. CATALOG OVERRIDES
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

-- 6. STORAGE BUCKETS: 'receipts' YOPIQ (private), 'avatars' ochiq
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', false)
on conflict (id) do update set public = false;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "public_read_buckets" on storage.objects;
drop policy if exists "any_upload_receipts_avatars" on storage.objects;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "avatars_auth_upload" on storage.objects;
create policy "avatars_auth_upload"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid() is not null);

drop policy if exists "receipts_owner_or_admin_read" on storage.objects;
create policy "receipts_owner_or_admin_read"
  on storage.objects for select
  using (
    bucket_id = 'receipts'
    and (
      public.is_admin()
      or (auth.uid() is not null and (storage.foldername(name))[1] = auth.uid()::text)
    )
  );

drop policy if exists "receipts_auth_upload" on storage.objects;
create policy "receipts_auth_upload"
  on storage.objects for insert
  with check (
    bucket_id = 'receipts'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );
