-- Extend wedding_rsvps for Phase F RSVP fields (WhatsApp number, attendance status, guest count, optional message)
alter table public.wedding_rsvps
  add column if not exists whatsapp_number text,
  add column if not exists attendance_status text not null default 'accept',
  add column if not exists guest_count integer not null default 1,
  add column if not exists message text;

alter table public.wedding_rsvps
  drop constraint if exists wedding_rsvps_at_least_one_guest,
  drop constraint if exists wedding_rsvps_attendance_status_check,
  drop constraint if exists wedding_rsvps_guest_count_check,
  drop constraint if exists wedding_rsvps_message_length_check;

alter table public.wedding_rsvps
  add constraint wedding_rsvps_attendance_status_check
    check (attendance_status in ('accept', 'decline')),
  add constraint wedding_rsvps_guest_count_check
    check (
      (attendance_status = 'accept' and guest_count between 1 and 20)
      or (attendance_status = 'decline' and guest_count = 0)
    ),
  add constraint wedding_rsvps_message_length_check
    check (message is null or char_length(message) <= 500);
