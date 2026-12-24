-- Create wedding_rsvps table with strict validation constraints and RLS
create table if not exists public.wedding_rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  haldi_count integer not null default 0,
  mehendi_count integer not null default 0,
  sangeet_count integer not null default 0,
  wedding_count integer not null default 0,
  reception_count integer not null default 0,
  created_at timestamptz not null default now(),

  constraint wedding_rsvps_guest_name_length
    check (char_length(trim(guest_name)) between 2 and 100),
  constraint wedding_rsvps_haldi_range
    check (haldi_count between 0 and 20),
  constraint wedding_rsvps_mehendi_range
    check (mehendi_count between 0 and 20),
  constraint wedding_rsvps_sangeet_range
    check (sangeet_count between 0 and 20),
  constraint wedding_rsvps_wedding_range
    check (wedding_count between 0 and 20),
  constraint wedding_rsvps_reception_range
    check (reception_count between 0 and 20),
  constraint wedding_rsvps_at_least_one_guest
    check ((haldi_count + mehendi_count + sangeet_count + wedding_count + reception_count) >= 1)
);

create index if not exists wedding_rsvps_created_at_idx
  on public.wedding_rsvps (created_at desc);

-- Enable Row Level Security and deny all direct public/anon client access.
-- All RSVP submissions are validated and inserted server-side via service_role.
alter table public.wedding_rsvps enable row level security;

revoke all on table public.wedding_rsvps from anon, authenticated;
