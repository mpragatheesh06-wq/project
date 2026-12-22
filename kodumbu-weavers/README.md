# Kodumbu Weavers Cooperative Society

A light, pastel-themed website for the Kodumbu Weavers Cooperative Society with a password-protected content office so the admin can change the website details directly.

## Features

- Public pages: Home, About, Collections (catalogue + product details), Our craft, Gallery, News & events, Contact (with enquiry form).
- Admin area at `/admin` with sign-in at `/admin/login`.
- Admin can edit:
  - Page content (home, about, craft, site name/tagline/footer)
  - Products catalogue (add/edit/delete, publish/draft, featured, images)
  - News & events
  - Gallery images
  - Contact details (address, phone, email, visiting hours)
  - Visitor messages
- Image upload from the admin panel (saved under `public/uploads`).
- SQLite database via Prisma; changes are reflected on the public site immediately after saving.

## Setup

```bash
npm install
cp .env.example .env   # if starting from a fresh copy
npm run db:migrate
npm run db:seed
npm run dev
```

The first seeded admin login comes from `.env`:

- `ADMIN_EMAIL` (default `admin@kodumbu.example`)
- `ADMIN_PASSWORD` (default `Kodumbu@2026`)
- `SESSION_SECRET` (set a long random value before deploying)

Change `ADMIN_PASSWORD` and `SESSION_SECRET` before going live, then run `npm run db:seed` again to update the admin password hash.

## Useful commands

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run db:migrate` — apply database migrations
- `npm run db:seed` — seed or refresh the sample content and admin account

## Notes

- Local uploads are written to `public/uploads`; for serverless production, connect image storage (S3/Cloudinary) or use external image URLs.
- SQLite is configured for local/small deployments; the Prisma schema can be switched to PostgreSQL for a hosted database.
