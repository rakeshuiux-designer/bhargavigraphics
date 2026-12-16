# Bhargavi Graphics website

Next.js (App Router) website for Bhargavi Graphics.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in values.
3. `npm run dev`

## Quote form backend (Supabase + Resend)
The quote form posts to `/api/quote` and:
- uploads the reference file to Supabase Storage bucket `quotes`
- inserts the enquiry into Supabase table `enquiries`
- optionally sends a notification email via Resend

### Supabase
1. Create a private Storage bucket named `quotes`.
2. Create the table:

```sql
create table enquiries(
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text,
  company text,
  mobile text,
  whatsapp text,
  email text,
  products text,
  quantity text,
  size text,
  material text,
  colour text,
  finishing text,
  location text,
  notes text,
  file_path text,
  status text default 'new'
);
```

3. Enable RLS (no public policies needed; server uses the service key).
4. Manage enquiries in Supabase Table Editor.

### Resend
- Add `RESEND_API_KEY` and `NOTIFY_EMAIL`.
- The code currently uses `onboarding@resend.dev` as sender; verify your domain in Resend to use your own sender address.

## Deploy (Vercel)
1. Import the GitHub repo into Vercel.
2. Add the environment variables from `.env.example` in Vercel Project Settings.
3. Add the domain in Vercel (Project > Domains) and set the DNS records shown.
4. Recommended canonical domain: `https://www.wedobulkprinting.in` (redirect apex to www).

## Images
- Product/service mockup images are in `public/products/<slug>-1.svg` (and `-2/-3`).
- Replace these with real photos/mockups when available (same filenames, or update the paths in code).

## Notes
- Contact details and WhatsApp number are configured via environment variables (with safe defaults in `lib/config.ts`).
- Portfolio link is configured in `lib/config.ts`.
