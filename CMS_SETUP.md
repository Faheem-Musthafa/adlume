# CMS Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. In Supabase Dashboard, open `Storage` and create a public bucket named `cms-media`.
5. In the Supabase SQL editor, run [`supabase/cms_schema.sql`](./supabase/cms_schema.sql).
6. Create a user in Supabase Auth with email/password for the admin login.
7. Start the app and open `/admin`.
8. Sign in with that user.
9. If no admin exists yet, claim the first admin account from the CMS screen.
10. Save content sections to seed the public site data into Supabase.

Notes:

- Public site content is stored in `cms_sections`.
- Leads are stored in `lead_submissions`.
- Media uploads go to the public `cms-media` bucket.
- The storage bucket should be created from the Supabase Dashboard instead of inserting into `storage.buckets` manually.
- The public site falls back to local default content until Supabase is configured.

hi