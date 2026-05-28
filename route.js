# Asam Sahitya Sabha, Noida Branch — Website + Admin Panel

A fully responsive website with a password-protected admin panel for managing
announcements, committee members, and a photo gallery — built on a **100% free**
tech stack.

- **Frontend:** Next.js 14 (App Router) + Tailwind CSS
- **Backend / DB / Storage:** Supabase (Free tier — PostgreSQL + 1 GB Storage)
- **Hosting:** Vercel (Free Hobby tier)
- **Admin auth:** a single shared password (no per-user accounts to manage)

Everything below can be done for **zero cost**.

---

## 1. What you get

- **Public home page** with a hero (branch name + registration details), live
  announcements, the executive committee, and a photo gallery with a lightbox.
- **Admin panel at `/admin`** (password protected) to:
  - Post / edit / delete announcements (pin important ones to the top).
  - Add / edit / remove committee members and their titles — nothing is
    hardcoded, so roles can change every term.
  - Upload photos with captions; the public gallery updates instantly.

---

## 2. Replace the logo (1 minute)

A placeholder logo is included at `public/logo.png`.
**Replace `public/logo.png` with the official logo** (keep the same filename).
A square PNG around 512×512 works best.

---

## 3. Set up Supabase (free)

1. Go to <https://supabase.com> → **New project**. Pick a name and a database
   password; choose the free plan. Wait ~2 minutes for it to provision.
2. In the left sidebar open **SQL Editor → New query**. Open the file
   `supabase/schema.sql` from this project, paste the whole thing in, and click
   **Run**. This creates the tables, security rules, the `media` storage bucket,
   and seeds the current committee from your letterhead.
3. Open **Project Settings → API** and copy these three values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

> The SQL already creates a **public** storage bucket called `media`. If you
> ever need to check it: **Storage** in the sidebar should list a `media`
> bucket marked Public.

---

## 4. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill it in:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ADMIN_PASSWORD=choose-a-strong-password
ADMIN_SESSION_SECRET=any-long-random-string-abc123xyz
```

- `ADMIN_PASSWORD` is what you type to log into `/admin`.
- `ADMIN_SESSION_SECRET` just needs to be a long random string (used to sign the
  login cookie). You can generate one with: `openssl rand -base64 32`.

---

## 5. Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000> for the site and
<http://localhost:3000/admin> for the admin panel.

---

## 6. Deploy free on Vercel

1. Push this project to a GitHub repository.
2. Go to <https://vercel.com> → **Add New → Project** → import that repo.
3. In **Environment Variables**, add the same five variables from your
   `.env.local` (URL, anon key, service role key, admin password, session
   secret).
4. Click **Deploy**. You'll get a free `https://your-project.vercel.app` URL.

Any time you edit content in `/admin`, the public site reflects it immediately
(pages are rendered fresh on each request).

---

## 7. Project structure

```
ass-noida-website/
├── public/
│   └── logo.png                  # ← replace with the official logo
├── supabase/
│   └── schema.sql                # run once in Supabase SQL editor
├── src/
│   ├── app/
│   │   ├── layout.js             # root layout + metadata
│   │   ├── globals.css           # Tailwind + brand styles
│   │   ├── page.js               # public home page (server-rendered)
│   │   ├── admin/page.js         # admin dashboard (client)
│   │   └── api/
│   │       ├── auth/route.js     # login (verify password, set cookie)
│   │       ├── logout/route.js   # logout
│   │       ├── committee/route.js# committee CRUD (protected)
│   │       ├── posts/route.js    # announcements CRUD (protected)
│   │       └── media/route.js    # image upload/delete (protected)
│   ├── components/
│   │   ├── Navbar.js  Hero.js  Announcements.js
│   │   ├── Committee.js  Gallery.js  Footer.js
│   │   └── admin/  Login.js  PostsManager.js  CommitteeManager.js  MediaManager.js
│   └── lib/
│       ├── supabaseClient.js     # public anon client (read-only)
│       ├── supabaseAdmin.js      # service-role client (server only)
│       ├── auth.js               # password check + signed cookie session
│       ├── org.js                # static letterhead details
│       └── data.js               # public data fetchers
```

---

## Security notes

- The browser only ever uses the **anon** key, and Row Level Security allows it
  to **read** data only. All create/update/delete operations go through server
  API routes that use the **service_role** key and first verify your admin
  session cookie.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` or `ADMIN_PASSWORD` in client code or
  commit `.env.local` to git (it's already in `.gitignore`).
