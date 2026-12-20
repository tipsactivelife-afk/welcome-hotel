create extension if not exists "pgcrypto";

create table admin_users (user_id uuid primary key references auth.users(id) on delete cascade, created_at timestamptz default now());
create or replace function is_admin() returns boolean language sql security definer stable as
$$ select exists(select 1 from admin_users where user_id = auth.uid()) $$;

create table site_settings (
  id int primary key default 1 check (id = 1),
  phone text not null default '+91 99911 77672',
  phone_tel text not null default '+919991177672',
  whatsapp_number text not null default '919991177672',
  whatsapp_message text not null default 'Namaste! I would like to enquire about a stay at Welcomhotel by ITC Hotels, Prayagraj.',
  email text, address text default '16, Tashkand Marg, Agnipath Colony, Civil Lines, Prayagraj, Uttar Pradesh 211001',
  hero_headline text default 'Where Timeless Grandeur Meets the Soul of Prayagraj',
  hero_subheadline text, socials jsonb default '{}', seo jsonb default '{}'
);
insert into site_settings (id) values (1) on conflict do nothing;

create table rooms (
  id uuid primary key default gen_random_uuid(), name text not null,
  category text not null check (category in ('Deluxe','Executive Club','Suite')),
  description text, size_sqft int, max_guests int, bed_type text,
  price_inr int not null, amenities text[] default '{}', images text[] default '{}',
  available boolean default true, sort int default 0, created_at timestamptz default now()
);
create table dining_venues (
  id uuid primary key default gen_random_uuid(), name text not null,
  kind text check (kind in ('All-Day Dining','Specialty Indian','Lounge & Coffee Bar','In-Room Dining')),
  description text, timings text, menu_url text, image text, active boolean default true, sort int default 0
);
create table banquets (
  id uuid primary key default gen_random_uuid(), name text not null, description text,
  cap_theatre int, cap_classroom int, cap_cluster int, cap_reception int,
  area_sqft int, image text, active boolean default true
);
create table gallery (
  id uuid primary key default gen_random_uuid(), url text not null, caption text,
  category text check (category in ('Architecture','Suites','Dining','Events','Heritage')),
  sort int default 0, active boolean default true
);
create table offers (
  id uuid primary key default gen_random_uuid(), title text not null, description text,
  promo_code text, discount_pct int, valid_from date, valid_to date, active boolean default true
);
create table testimonials (
  id uuid primary key default gen_random_uuid(), guest_name text not null, city text,
  rating numeric(2,1) default 5, quote text not null, approved boolean default false, featured boolean default false
);
create table bookings (
  id uuid primary key default gen_random_uuid(), ref text unique default upper(substr(md5(random()::text),1,8)),
  kind text not null check (kind in ('room','dining','event')),
  status text not null default 'Pending' check (status in ('Pending','Confirmed','Checked-In','Cancelled')),
  guest_name text not null, phone text not null, email text,
  room_id uuid references rooms(id), check_in date, check_out date, guests int, party_date timestamptz,
  event_type text, notes text, amount_inr int, created_at timestamptz default now()
);

-- RLS
do $$ declare t text; begin
  foreach t in array array['admin_users','site_settings','rooms','dining_venues','banquets','gallery','offers','testimonials','bookings']
  loop execute format('alter table %I enable row level security', t);
       if t <> 'admin_users' then execute format('create policy "admin all" on %I for all using (is_admin()) with check (is_admin())', t); end if;
  end loop; end $$;

create policy "public read settings" on site_settings for select using (true);
create policy "public read rooms" on rooms for select using (available);
create policy "public read dining" on dining_venues for select using (active);
create policy "public read banquets" on banquets for select using (active);
create policy "public read gallery" on gallery for select using (active);
create policy "public read offers" on offers for select using (active);
create policy "public read reviews" on testimonials for select using (approved);
create policy "public create booking" on bookings for insert with check (status = 'Pending');
create policy "self admin check" on admin_users for select using (user_id = auth.uid());
