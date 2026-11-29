# Admin Panel Setup

The admin panel lives at **`/admin`** on the website. It lets you:

- See every **free-trial signup** (name, WhatsApp, business, what they
  want made), mark each one New / Contacted / Converted / Closed, add
  notes, and delete signups.
- Change the **package prices** (PKR / INR / USD) — the website picks
  the new prices up within about a minute, with no redeploy.

---

## Signing in today — the panel password

The panel works right now, with no setup. Go to **`/admin/login`** and
sign in with the panel password:

- **Current panel password: `smsa-admin`** (a temporary default)

Anyone with this password can open the panel, so set your own as soon
as you can:

1. Go to [vercel.com](https://vercel.com), open this site's project.
2. Open **Settings → Environment Variables** and add, for the
   **Production** environment:

   | Name | Value |
   | --- | --- |
   | `ADMIN_PASSWORD` | a strong password of your choice |

3. Redeploy the site (Deployments → ⋯ on the latest → Redeploy, or any
   code push). From then on, only your password signs in — the default
   stops working and everyone is signed out.

Until a database is connected (below), signups and price changes are
kept in a local file on the server. That file does **not** persist
across Vercel deployments and may not survive on serverless storage —
so treat the panel as fully usable for prices and day-to-day checks,
but connect the database before real clients start signing up.

---

## Optional upgrade — connect the database (Supabase)

Connecting Supabase makes signups and settings permanent, and switches
the panel sign-in to your own email and password (the panel password
above then steps aside). You need one thing, free:

- A **Supabase** account — this is the database where signups and
  settings will live.

Time needed: about 10 minutes, once.

---

## Step 1 — Create the Supabase project

1. Go to [supabase.com](https://supabase.com) and sign up / sign in.
2. Click **New project**.
3. Give it any name (for example `smsa`), set a database password
   (save it in your password manager — you will not need it day to
   day), pick the region closest to your clients, and click
   **Create new project**.
4. Wait a minute or two while it is set up.

## Step 2 — Create the tables

1. In the Supabase project, open **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Open the file **`supabase/schema.sql`** from this project folder,
   copy the whole file, and paste it into the query box.
4. Click **Run**. You should see "Success. No rows returned".
5. To check it worked: open **Table Editor**. You should see two
   tables — `trials` (empty for now) and `site_settings` (holding the
   current package prices).

## Step 3 — Create your admin login

1. In Supabase, open **Authentication** in the left sidebar, then
   **Users**.
2. Click **Add user → Create new user**.
3. Enter **your email** and a **strong password**, and tick
   **Auto Confirm User** if that option appears.
4. Click **Create user**.

This email and password are what you will use on the website's
`/admin/login` page. There is no public sign-up — only users you
create here can ever sign in.

## Step 4 — Copy the three connection keys

1. In Supabase, open **Project Settings** (the gear icon) → **API**.
2. You will see the **Project URL** and, under Project API keys, the
   **anon / public** key and the **service_role** key. You need all
   three in the next step.

> ⚠️ **The `service_role` key is a master key.** It is used only by
> the website's server to save new signups into the private trials
> table. Never post it anywhere public, never put it in code that
> runs in the browser, and never give it a `NEXT_PUBLIC_` name.

## Step 5 — Add the keys to Vercel

1. Go to [vercel.com](https://vercel.com), open this site's project.
2. Open **Settings → Environment Variables**.
3. Add these three variables (for the **Production** environment):

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from Step 4 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon / public key |
   | `SUPABASE_SERVICE_ROLE_KEY` | the service_role key |

4. Save each one.

## Step 6 — Redeploy and sign in

1. In Vercel, open **Deployments**, click the **⋯** menu on the latest
   deployment, and choose **Redeploy**. (Any normal code push also
   redeploys.)
2. When it finishes, visit **`/admin/login`** on the website and sign
   in with the email and password from Step 3.
3. New trial signups will now land in **Admin → Trial signups**, and
   price changes made in **Admin → Prices** will appear on the
   website within about a minute.

---

## If something looks wrong

- **Sign-in says the password did not match** — the panel password is
  wrong, or a custom `ADMIN_PASSWORD` has been set in Vercel and the
  default no longer applies. Check the environment variable.
- **After connecting Supabase, sign-in asks for an email** — that is
  expected: database mode replaces the panel password. Use the admin
  user from Step 3; if the email and password do not match, redo
  Step 3.
- **Signups still do not appear** — in database mode, check that
  `SUPABASE_SERVICE_ROLE_KEY` was added exactly, and that Step 2 ran
  without errors. Without a database, signups are kept in a local
  file that does not persist on Vercel.
- **Prices did not change on the site** — wait a full minute (the
  site caches prices briefly), then hard-refresh.
