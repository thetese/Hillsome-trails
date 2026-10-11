-- The Hillsome Journal. Apply to the SAME dedicated Hillsome Trails Supabase instance
-- that provides hillsome_staff and hillsome_staff_sessions, not to an unrelated project.
create table if not exists public.hillsome_journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug)<=100),
  title text not null check (char_length(title) between 5 and 180),
  excerpt text not null check (char_length(excerpt) between 20 and 500),
  body text not null check (char_length(body) between 50 and 10000),
  category text not null check (category in ('Destinations','Travel stories','Community & conservation','Hillsome news','Travel advice')),
  cover_image text not null default '/images/rwanda-hills.webp',
  image_alt text not null default '',
  author text not null default 'Hillsome Trails Editorial',
  status text not null default 'draft' check (status in ('draft','published')),
  featured boolean not null default false,
  published_at timestamptz,
  seo_title text not null default '',
  seo_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (char_length(cover_image)<=1200 and char_length(image_alt)<=220 and char_length(author)<=120
    and char_length(seo_title)<=180 and char_length(seo_description)<=500)
);
create index if not exists hillsome_journal_published on public.hillsome_journal_posts(status,published_at desc);
alter table public.hillsome_journal_posts enable row level security;
revoke all on public.hillsome_journal_posts from anon, authenticated;
grant select,insert,update,delete on public.hillsome_journal_posts to service_role;
-- Uploads require server-side staff authentication, and use the service role.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('hillsome-journal','hillsome-journal',true,6291456,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
