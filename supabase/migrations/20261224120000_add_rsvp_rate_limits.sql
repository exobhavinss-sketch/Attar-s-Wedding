-- Persistent, serverless-safe rate limiting table for RSVP submissions
create table if not exists public.rsvp_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists rsvp_rate_limits_ip_created_idx
  on public.rsvp_rate_limits (ip_hash, created_at desc);

alter table public.rsvp_rate_limits enable row level security;

revoke all on table public.rsvp_rate_limits from anon, authenticated;

-- Atomically prune expired entries for ip_hash, check count, and record attempt.
-- Returns TRUE if the request is allowed, FALSE if rate-limited.
create or replace function public.check_rsvp_rate_limit(
  p_ip_hash text,
  p_window_seconds integer default 600,
  p_max_requests integer default 5
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_cutoff timestamptz := now() - make_interval(secs => p_window_seconds);
  v_count integer;
begin
  delete from public.rsvp_rate_limits
  where ip_hash = p_ip_hash
    and created_at < v_cutoff;

  select count(*)
  into v_count
  from public.rsvp_rate_limits
  where ip_hash = p_ip_hash
    and created_at >= v_cutoff;

  if v_count >= p_max_requests then
    return false;
  end if;

  insert into public.rsvp_rate_limits (ip_hash)
  values (p_ip_hash);

  return true;
end;
$$;

revoke all on function public.check_rsvp_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rsvp_rate_limit(text, integer, integer) to service_role;
