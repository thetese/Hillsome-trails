# The Hillsome Journal

## Routes
- /journal — editorial landing page, topic search and category filters.
- /journal/[slug] — article pages with canonical metadata and BlogPosting JSON-LD.
- /journal/feed.xml — RSS feed.
- /staff/journal — staff-only publishing dashboard.
- /api/staff/journal — authenticated create/update and list.
- /api/staff/journal/upload — authenticated cover image uploads to Supabase Storage.

## One-time database setup
Run database/journal.sql in the SAME Hillsome Trails Supabase project already
hosting hillsome_staff and hillsome_staff_sessions. Do not use an unrelated project.
The connected Supabase account presently does not expose a dedicated Hillsome
project, so the schema has been committed but not applied remotely.

Reuse existing server-only SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY,
plus existing staff login configuration. Never expose the service-role key
to browser JavaScript. Public readers only receive published, due articles.
The database table is service-role-only with RLS enabled. Image uploads also
run on the server after an active staff session is verified.

## Editorial workflow
1. Log in to /staff, then select Journal publishing.
2. Create an article with a unique URL, excerpt, body, category and image alt.
3. Upload a cover or choose an existing site image; fill in SEO fields.
4. Save a draft, preview its text or publish. A future publish date schedules
   visibility automatically, without a cron job.
5. Use the Journal landing page and /sitemap.xml to confirm indexing routes.

Three evergreen launch features are versioned in lib/journal.ts and visible
even before the database is configured. New database articles override a launch
post of the same slug. Staff publishing becomes operational only after applying
the SQL to the correct configured database.

## Editorial guidelines
- Publish original and fact-checked reporting. Do not invent company announcements,
  customer stories, first-hand trips or conservation partnerships.
- Use descriptive titles, meaningful alt text and natural internal links to
  relevant tours and destination pages.
- Check permit fees, park rules and dates against current official sources
  before publishing time-sensitive guides.
- Preview on mobile and desktop and inspect the sitemap and RSS feed.
