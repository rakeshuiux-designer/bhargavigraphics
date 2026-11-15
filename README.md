# Bhargavi Graphics website
1. `npm install && npm run dev`
2. Copy `.env.example` to `.env.local` and fill in values (WhatsApp, phone, email are placeholders).
3. Supabase: create a private Storage bucket `quotes` and this table:
   `create table enquiries(id bigint generated always as identity primary key,created_at timestamptz default now(),name text,company text,mobile text,whatsapp text,email text,products text,quantity text,size text,material text,colour text,finishing text,location text,notes text,file_path text,status text default 'new');`
   Enable RLS (no policies). Manage enquiries in Supabase Table Editor.
4. Resend: add RESEND_API_KEY and NOTIFY_EMAIL (verify your domain to change the sender).
5. Deploy on Vercel (import repo, add env vars), then add wedobulkprinting.in under Project > Domains and set the DNS records shown.
6. Replace mockups by adding images at `public/products/<slug>-1.webp` and swapping the placeholder boxes for `<img>`.
