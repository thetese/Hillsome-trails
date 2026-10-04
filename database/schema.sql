-- Install once in a dedicated Hillsome Trails Supabase project.
-- All customer data and functions are available only to server-side service_role.
create table public.hillsome_staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default true
);
create table public.hillsome_staff_sessions (
  token_hash text primary key check (length(token_hash) = 64),
  user_id uuid not null references public.hillsome_staff(user_id) on delete cascade,
  expires_at timestamptz not null
);
create table public.hillsome_backend_access (
  singleton boolean primary key default true check(singleton),
  secret_hash text not null check(length(secret_hash)=64)
);
create table public.hillsome_requests (
  id uuid primary key,
  reference text not null unique,
  tracking_hash text not null,
  payload_hash text not null,
  payload jsonb not null,
  status text not null default 'new' check (status in ('new','reviewing','quoted','confirmed','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  public_note text not null default '',
  internal_note text not null default '',
  quote_amount numeric(12,2) check (quote_amount > 0),
  quote_currency text not null default 'USD' check (quote_currency in ('USD','RWF','EUR','GBP')),
  quote_details text not null default '',
  availability_checked boolean not null default false,
  customer_accepted boolean not null default false,
  check (length(tracking_hash) = 64 and length(payload_hash) = 64),
  check (length(public_note) <= 2000 and length(internal_note) <= 4000 and length(quote_details) <= 4000)
);
create table public.hillsome_request_events (
  id bigint generated always as identity primary key,
  request_id uuid not null references public.hillsome_requests(id) on delete cascade,
  actor uuid not null references auth.users(id),
  previous_status text not null,
  next_status text not null,
  created_at timestamptz not null default now()
);
create table public.hillsome_rate_limits (
  key text primary key,
  window_start timestamptz not null,
  attempts integer not null
);
alter table public.hillsome_staff enable row level security;
alter table public.hillsome_staff_sessions enable row level security;
alter table public.hillsome_backend_access enable row level security;
alter table public.hillsome_requests enable row level security;
alter table public.hillsome_request_events enable row level security;
alter table public.hillsome_rate_limits enable row level security;
revoke all on public.hillsome_staff, public.hillsome_requests, public.hillsome_request_events, public.hillsome_rate_limits from anon, authenticated;
revoke all on public.hillsome_staff_sessions from anon, authenticated;
revoke all on public.hillsome_backend_access from anon, authenticated;
grant all on public.hillsome_staff, public.hillsome_requests, public.hillsome_request_events, public.hillsome_rate_limits to service_role;
grant all on public.hillsome_staff_sessions to service_role;
grant select on public.hillsome_backend_access to service_role;
grant usage, select on sequence public.hillsome_request_events_id_seq to service_role;
create index hillsome_requests_status_created on public.hillsome_requests(status, created_at desc);
create index hillsome_events_request on public.hillsome_request_events(request_id, created_at);

create function public.hillsome_rate_limit(p_key text, p_limit integer, p_seconds integer)
returns void language plpgsql security invoker set search_path = '' as $$
declare n integer; start_at timestamptz;
begin
  if length(p_key) <> 64 or p_limit < 1 or p_seconds < 1 then raise exception 'invalid_rate_limit'; end if;
  start_at := to_timestamp(floor(extract(epoch from now()) / p_seconds) * p_seconds);
  delete from public.hillsome_rate_limits where window_start < now() - interval '2 days';
  insert into public.hillsome_rate_limits(key, window_start, attempts) values(p_key, start_at, 1)
  on conflict(key) do update set attempts = case when hillsome_rate_limits.window_start = start_at then hillsome_rate_limits.attempts + 1 else 1 end, window_start = start_at
  returning attempts into n;
  if n > p_limit then raise exception 'rate_limit'; end if;
end;
$$;

create function public.hillsome_submit_request(p_id uuid, p_reference text, p_tracking_hash text, p_payload_hash text, p_payload jsonb, p_rate_key text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare existing public.hillsome_requests;
begin
  -- Lock the submission identity so retries cannot race or create duplicate records.
  perform pg_advisory_xact_lock(hashtextextended(p_id::text, 0));
  select * into existing from public.hillsome_requests where id = p_id;
  if found then
    if existing.payload_hash <> p_payload_hash then raise exception 'request_conflict'; end if;
    return jsonb_build_object('reference',existing.reference);
  end if;
  perform public.hillsome_rate_limit(p_rate_key, 5, 3600);
  insert into public.hillsome_requests(id,reference,tracking_hash,payload_hash,payload)
  values(p_id,p_reference,p_tracking_hash,p_payload_hash,p_payload);
  return jsonb_build_object('reference',p_reference);
end;
$$;

create function public.hillsome_update_request(p_id uuid, p_actor uuid, p_expected timestamptz, p_status text, p_public_note text, p_internal_note text, p_quote_amount numeric, p_quote_currency text, p_quote_details text, p_availability_checked boolean, p_customer_accepted boolean)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare existing public.hillsome_requests;
begin
  if not exists(select 1 from public.hillsome_staff where user_id = p_actor and enabled) then raise exception 'staff_required'; end if;
  select * into existing from public.hillsome_requests where id = p_id for update;
  if not found or existing.updated_at <> p_expected then raise exception 'request_conflict'; end if;
  if p_status <> existing.status and not (
    (existing.status = 'new' and p_status in ('reviewing','cancelled')) or
    (existing.status = 'reviewing' and p_status in ('quoted','completed','cancelled')) or
    (existing.status = 'quoted' and p_status in ('reviewing','confirmed','cancelled')) or
    (existing.status = 'confirmed' and p_status in ('completed','cancelled'))
  ) then raise exception 'invalid_transition'; end if;
  if p_status = 'quoted' and existing.payload->>'kind' = 'community' then raise exception 'invalid_transition'; end if;
  if p_status in ('quoted','confirmed') and (p_quote_amount is null or p_quote_amount <= 0 or length(trim(p_quote_details)) < 10) then raise exception 'invalid_transition'; end if;
  if p_status = 'confirmed' and (not p_availability_checked or not p_customer_accepted or existing.payload->>'kind' <> 'travel' or existing.payload->>'mode' <> 'reservation') then raise exception 'invalid_transition'; end if;
  if p_status = 'completed' and existing.status = 'reviewing' and existing.payload->>'mode' = 'reservation' then raise exception 'invalid_transition'; end if;
  update public.hillsome_requests set status=p_status,public_note=p_public_note,internal_note=p_internal_note,quote_amount=p_quote_amount,quote_currency=p_quote_currency,quote_details=p_quote_details,availability_checked=p_availability_checked,customer_accepted=p_customer_accepted,updated_at=clock_timestamp() where id=p_id;
  insert into public.hillsome_request_events(request_id,actor,previous_status,next_status) values(p_id,p_actor,existing.status,p_status);
  return jsonb_build_object('reference',existing.reference,'status',p_status);
end;
$$;
revoke execute on function public.hillsome_rate_limit(text,integer,integer) from public,anon,authenticated;
revoke execute on function public.hillsome_submit_request(uuid,text,text,text,jsonb,text) from public,anon,authenticated;
revoke execute on function public.hillsome_update_request(uuid,uuid,timestamptz,text,text,text,numeric,text,text,boolean,boolean) from public,anon,authenticated;
grant execute on function public.hillsome_rate_limit(text,integer,integer), public.hillsome_submit_request(uuid,text,text,text,jsonb,text), public.hillsome_update_request(uuid,uuid,timestamptz,text,text,text,numeric,text,text,boolean,boolean) to service_role;
