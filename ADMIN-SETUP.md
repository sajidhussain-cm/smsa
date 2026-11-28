# Admin Panel Setup

The admin panel lives at **`/admin`** on the website. It lets you:

- See every **free-trial signup** (name, WhatsApp, business, what they
  want made), mark each one New / Contacted / Converted / Closed, add
  notes, and delete signups.
- Change the **package prices** (PKR / INR / USD) — the website picks
  the new prices up within about a minute, with no redeploy.

Until the one-time setup below is done, the website keeps working
exactly as it does now: signups are kept in a local file and prices
come from the built-in price list. Nothing breaks either way — but
note the local signup file does **not** persist on Vercel, so connect
the database before real clients start signing up.

You need one thing, free:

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

- **`/admin` says "not switched on yet"** — the environment variables
  are missing or the site has not been redeployed since they were
  added. Redo Steps 5–6.
- **Sign-in says the email and password did not match** — the admin
  user was not created, or the password differs. Redo Step 3.
- **Signups still do not appear** — check that
  `SUPABASE_SERVICE_ROLE_KEY` was added exactly, and that Step 2 ran
  without errors.
- **Prices did not change on the site** — wait a full minute (the
  site caches prices briefly), then hard-refresh.
