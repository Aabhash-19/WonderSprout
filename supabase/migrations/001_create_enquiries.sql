-- WonderSprout Enquiries Schema & Least-Privilege Security Policies
-- Follows Sections 16 & 17 of WonderSprout_Antigravity_Master_Build_Specification.pdf

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  created_at timestamptz not null default now(),
  parent_name text not null check (char_length(trim(parent_name)) between 2 and 100),
  phone_e164 text not null check (phone_e164 ~ '^\+[1-9][0-9]{9,14}$'),
  email text check (email is null or (char_length(email) <= 254 and position('@' in email) > 1)),
  child_age_band text not null check (
    child_age_band in (
      '18 months - 2 years',
      '2 - 3 years',
      '3 - 4 years',
      '4 - 5 years',
      '5 - 6 years'
    )
  ),
  programme_interest text not null check (
    programme_interest in (
      'Toddlers',
      'Play Group',
      'Pre-Nursery',
      'Nursery',
      'Kindergarten',
      'Not sure'
    )
  ),
  preferred_session text check (preferred_session is null or char_length(preferred_session) <= 120),
  message text check (message is null or char_length(message) <= 1000),
  contact_consent_at timestamptz not null,
  source_path text not null default '/' check (char_length(source_path) <= 300),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'visit-arranged', 'enrolled', 'closed')
  ),
  retention_review_at date
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

-- Strict privacy-by-design: public browser roles cannot read, insert, update, or delete leads.
-- Only the server-side Next.js Route Handler using SUPABASE_SERVICE_ROLE_KEY writes to this table.
alter table public.enquiries enable row level security;

revoke all on table public.enquiries from public;
revoke all on table public.enquiries from anon;
revoke all on table public.enquiries from authenticated;

comment on table public.enquiries is
  'Parent-led admissions enquiries for WonderSprout. Never stores child names, DOBs, photos, or medical/developmental profiles.';
