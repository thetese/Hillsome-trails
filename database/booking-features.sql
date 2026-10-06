-- Apply after schema.sql in the dedicated Hillsome database. No sample capacity or rates.
create table public.hillsome_departures (
 tour text not null, day date not null, capacity integer not null check(capacity between 1 and 50),
 closed boolean not null default false, updated_at timestamptz not null default now(), primary key(tour,day)
);
create table public.hillsome_booking_terms (
 request_id uuid primary key references public.hillsome_requests(id), version uuid not null default gen_random_uuid(),
 deposit numeric(12,2) not null check(deposit>0), terms text not null check(length(terms) between 20 and 6000),
 due date not null, accepted_version uuid, accepted_at timestamptz, updated_at timestamptz not null default now()
);
create table public.hillsome_payments (
 id uuid primary key default gen_random_uuid(), request_id uuid not null references public.hillsome_requests(id),
 terms_version uuid not null, amount numeric(12,2) not null check(amount>0), currency text not null,
 status text not null default 'pending' check(status in ('pending','paid','failed')),
 checkout_url text, provider_id text unique, created_at timestamptz not null default now(), paid_at timestamptz
);
create table public.hillsome_subscribers (
 id uuid primary key default gen_random_uuid(), email text not null unique, language text not null check(language in ('en','fr','rw')),
 status text not null default 'pending' check(status in ('pending','active','unsubscribed')), nonce uuid not null default gen_random_uuid(),
 consent_at timestamptz not null default now(), confirmed_at timestamptz, expires_at timestamptz not null default now()+interval '48 hours',
 provider_synced boolean not null default false
);
create index hillsome_payments_request on public.hillsome_payments(request_id);
create index hillsome_departures_day on public.hillsome_departures(day);
alter table public.hillsome_departures enable row level security;
alter table public.hillsome_booking_terms enable row level security;
alter table public.hillsome_payments enable row level security;
alter table public.hillsome_subscribers enable row level security;
revoke all on public.hillsome_departures,public.hillsome_booking_terms,public.hillsome_payments,public.hillsome_subscribers from anon,authenticated;
grant all on public.hillsome_departures,public.hillsome_booking_terms,public.hillsome_payments,public.hillsome_subscribers to service_role;

create function public.hillsome_departure_capacity(p_tour text,p_from date,p_to date) returns jsonb
language sql security invoker set search_path='' as $$
 select coalesce(jsonb_agg(jsonb_build_object('day',d.day,'remaining',greatest(0,d.capacity-coalesce(b.used,0)),'closed',d.closed,'updated_at',d.updated_at) order by d.day),'[]'::jsonb)
 from public.hillsome_departures d left join lateral (
 select sum((r.payload->>'guests')::integer) used from public.hillsome_requests r
 where r.status='confirmed' and r.payload->>'tour'=d.tour and r.payload->>'start'=d.day::text
 ) b on true where d.tour=p_tour and d.day between p_from and p_to;
$$;
create function public.hillsome_save_departure(p_actor uuid,p_tour text,p_day date,p_capacity integer,p_closed boolean,p_expected timestamptz) returns void
language plpgsql security invoker set search_path='' as $$
declare existing public.hillsome_departures; used integer;
begin
 if not exists(select 1 from public.hillsome_staff where user_id=p_actor and enabled) then raise exception 'staff_required'; end if;
 if p_day < current_date or p_day>current_date+730 then raise exception 'invalid_departure'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_tour||p_day::text,0));
 select * into existing from public.hillsome_departures where tour=p_tour and day=p_day for update;
 if (found and existing.updated_at is distinct from p_expected) or (not found and p_expected is not null) then raise exception 'request_conflict'; end if;
 select coalesce(sum((payload->>'guests')::integer),0) into used from public.hillsome_requests where status='confirmed' and payload->>'tour'=p_tour and payload->>'start'=p_day::text;
 if p_capacity<used then raise exception 'capacity_below_bookings'; end if;
 insert into public.hillsome_departures(tour,day,capacity,closed) values(p_tour,p_day,p_capacity,p_closed)
 on conflict(tour,day) do update set capacity=p_capacity,closed=p_closed,updated_at=clock_timestamp();
end; $$;
create function public.hillsome_inventory_guard() returns trigger
language plpgsql security invoker set search_path='' as $$
declare slot public.hillsome_departures; used integer;
begin
 if new.status='confirmed' and (old.status<>'confirmed' or new.payload is distinct from old.payload) then
  perform pg_advisory_xact_lock(hashtextextended((new.payload->>'tour')||(new.payload->>'start'),0));
  select * into slot from public.hillsome_departures where tour=new.payload->>'tour' and day::text=new.payload->>'start' for update;
  if found then
   select coalesce(sum((payload->>'guests')::integer),0) into used from public.hillsome_requests where id<>new.id and status='confirmed' and payload->>'tour'=slot.tour and payload->>'start'=slot.day::text;
   if slot.closed or used+(new.payload->>'guests')::integer>slot.capacity then raise exception 'departure_full'; end if;
  end if;
 end if;
 if new.quote_amount is distinct from old.quote_amount or new.quote_currency is distinct from old.quote_currency or new.quote_details is distinct from old.quote_details then
  if exists(select 1 from public.hillsome_payments where request_id=new.id and status in ('pending','paid')) then raise exception 'payment_in_progress'; end if;
  new.customer_accepted:=false;
  update public.hillsome_booking_terms set accepted_version=null,accepted_at=null where request_id=new.id;
 end if;
 return new;
end; $$;
create trigger hillsome_inventory_guard before update on public.hillsome_requests for each row execute function public.hillsome_inventory_guard();
create function public.hillsome_save_terms(p_actor uuid,p_request uuid,p_deposit numeric,p_terms text,p_due date,p_expected uuid) returns void
language plpgsql security invoker set search_path='' as $$
declare r public.hillsome_requests; b public.hillsome_booking_terms;
begin
 if not exists(select 1 from public.hillsome_staff where user_id=p_actor and enabled) then raise exception 'staff_required'; end if;
 select * into r from public.hillsome_requests where id=p_request for update;
 if not found or r.status not in ('quoted','confirmed') or r.payload->>'kind'<>'travel' or p_deposit>r.quote_amount or p_due<current_date then raise exception 'invalid_terms'; end if;
 select * into b from public.hillsome_booking_terms where request_id=p_request;
 if (found and b.version is distinct from p_expected) or (not found and p_expected is not null) then raise exception 'request_conflict'; end if;
 if exists(select 1 from public.hillsome_payments where request_id=p_request and status in ('pending','paid')) then raise exception 'payment_in_progress'; end if;
 insert into public.hillsome_booking_terms(request_id,deposit,terms,due) values(p_request,p_deposit,p_terms,p_due)
 on conflict(request_id) do update set deposit=p_deposit,terms=p_terms,due=p_due,version=gen_random_uuid(),accepted_version=null,accepted_at=null,updated_at=now();
 update public.hillsome_requests set customer_accepted=false,updated_at=clock_timestamp() where id=p_request;
end; $$;
create function public.hillsome_accept_terms(p_request uuid,p_version uuid,p_expected timestamptz) returns void
language plpgsql security invoker set search_path='' as $$
declare r public.hillsome_requests; b public.hillsome_booking_terms;
begin
 select * into r from public.hillsome_requests where id=p_request for update;
 select * into b from public.hillsome_booking_terms where request_id=p_request for update;
 if r.status not in ('quoted','confirmed') or r.updated_at is distinct from p_expected or b.version is distinct from p_version or b.due<current_date then raise exception 'request_conflict'; end if;
 update public.hillsome_booking_terms set accepted_version=version,accepted_at=now() where request_id=p_request;
 update public.hillsome_requests set customer_accepted=true,updated_at=clock_timestamp() where id=p_request;
end; $$;
create function public.hillsome_begin_payment(p_request uuid) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare r public.hillsome_requests; b public.hillsome_booking_terms; p public.hillsome_payments;
begin
 select * into r from public.hillsome_requests where id=p_request for update;
 select * into b from public.hillsome_booking_terms where request_id=p_request for update;
 if not found or r.id is null or r.status<>'confirmed' or not r.customer_accepted or not r.availability_checked or b.accepted_version is distinct from b.version or b.due<current_date then raise exception 'payment_not_ready'; end if;
 if exists(select 1 from public.hillsome_payments where request_id=p_request and status='paid') then raise exception 'deposit_already_paid'; end if;
 select * into p from public.hillsome_payments where request_id=p_request and status='pending' order by created_at desc limit 1;
 if not found then
 insert into public.hillsome_payments(request_id,terms_version,amount,currency) values(p_request,b.version,b.deposit,r.quote_currency) returning * into p;
 end if;
 return to_jsonb(p);
end; $$;
create function public.hillsome_settle_payment(p_id uuid,p_provider text,p_amount numeric,p_currency text) returns void
language plpgsql security invoker set search_path='' as $$
declare p public.hillsome_payments;
begin
 select * into p from public.hillsome_payments where id=p_id for update;
 if not found or p.amount is distinct from p_amount or p.currency is distinct from p_currency or p_provider is null or length(p_provider)=0 then raise exception 'payment_mismatch'; end if;
 if p.status='paid' then
  if p.provider_id<>p_provider then raise exception 'payment_mismatch'; end if;
  return;
 end if;
 update public.hillsome_payments set status='paid',provider_id=p_provider,paid_at=now() where id=p_id;
end; $$;
create function public.hillsome_subscribe(p_email text,p_language text,p_rate_key text) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare s public.hillsome_subscribers;
begin
 perform public.hillsome_rate_limit(p_rate_key,5,3600);
 perform pg_advisory_xact_lock(hashtextextended(p_email,0));
 select * into s from public.hillsome_subscribers where email=p_email for update;
 if found and s.status='active' then return jsonb_build_object('active',true); end if;
 insert into public.hillsome_subscribers(email,language) values(p_email,p_language)
 on conflict(email) do update set status='pending',language=p_language,nonce=gen_random_uuid(),consent_at=now(),expires_at=now()+interval '48 hours',provider_synced=false
 returning * into s;
 return to_jsonb(s);
end; $$;
create function public.hillsome_newsletter_action(p_id uuid,p_nonce uuid,p_action text) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare s public.hillsome_subscribers;
begin
 select * into s from public.hillsome_subscribers where id=p_id for update;
 if not found or s.nonce<>p_nonce then raise exception 'newsletter_token_invalid'; end if;
 if p_action='confirm' then
  if s.status='unsubscribed' then raise exception 'newsletter_token_invalid'; end if;
  if s.expires_at<now() then raise exception 'newsletter_token_expired'; end if;
  update public.hillsome_subscribers set status='active',confirmed_at=coalesce(confirmed_at,now()) where id=p_id returning * into s;
 elsif p_action='unsubscribe' then
  update public.hillsome_subscribers set status='unsubscribed',provider_synced=false where id=p_id returning * into s;
 else raise exception 'newsletter_token_invalid'; end if;
 return to_jsonb(s);
end; $$;
-- Functions and trigger routines never run with elevated privileges.
revoke all on function public.hillsome_departure_capacity(text,date,date),public.hillsome_save_departure(uuid,text,date,integer,boolean,timestamptz),public.hillsome_inventory_guard(),public.hillsome_save_terms(uuid,uuid,numeric,text,date,uuid),public.hillsome_accept_terms(uuid,uuid,timestamptz),public.hillsome_begin_payment(uuid),public.hillsome_settle_payment(uuid,text,numeric,text),public.hillsome_subscribe(text,text,text),public.hillsome_newsletter_action(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.hillsome_departure_capacity(text,date,date),public.hillsome_save_departure(uuid,text,date,integer,boolean,timestamptz),public.hillsome_inventory_guard(),public.hillsome_save_terms(uuid,uuid,numeric,text,date,uuid),public.hillsome_accept_terms(uuid,uuid,timestamptz),public.hillsome_begin_payment(uuid),public.hillsome_settle_payment(uuid,text,numeric,text),public.hillsome_subscribe(text,text,text),public.hillsome_newsletter_action(uuid,uuid,text) to service_role;
