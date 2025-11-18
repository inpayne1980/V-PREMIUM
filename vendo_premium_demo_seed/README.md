# Vendo.Bio — Premium Demo Seed

## Quickstart (local)
1. Create a Supabase project (US region recommended).
2. Run the SQL in `db/migrations/2025-01-01_core.sql` in the Supabase SQL editor. This seeds a `demo` profile.
3. Copy `.env.example` to `.env.local` and fill in Supabase values.
4. npm install
5. npm run dev
6. Visit http://localhost:3000 and open /u/demo

### What you should see
- A public demo profile at /u/demo with seeded links.
- An Owner Console at /owner (requires signing in with Supabase Auth).

## Vercel Deploy (recommended)
1. Push this repo to GitHub.
2. Import the repo to Vercel (https://vercel.com/new).
3. In Vercel Project Settings → Environment Variables, add:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - NEXT_PUBLIC_APP_URL (e.g. https://your-deploy-url.vercel.app)
   - OWNER_ALLOWLIST
   - NEXT_PUBLIC_FEATURE_PREMIUM_DEMO=1
4. Set Vercel build command: `npm run build` and install command `npm install`.
5. Deploy. After deploy, visit `https://<your-project>.vercel.app/u/demo`.

## Security note (demo)
This scaffold includes basic RLS policies in the migrations. Before using in production:
- Replace placeholder secrets.
- Harden policies and test auth flows.
- Configure backups and rate limits.

