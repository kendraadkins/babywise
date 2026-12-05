# Setting up Google sign-in (step by step)

This takes about 20 to 30 minutes, and everything here is free.

You'll set up two accounts:

1. **Supabase** stores users and their saved checklist and budget, and handles the sign-in.
2. **Google Cloud** lets the app show the "Continue with Google" pop-up.

You'll copy a few values between them, and two values into a file on your computer called
`.env.local`. That file is ignored by git, so it never ends up on GitHub.

> **Never commit secrets.** The Google **Client Secret** only goes into the Supabase dashboard,
> never into the code or `.env.local`. The two values in `.env.local` are designed to be public,
> because they ship inside the app. Your data is protected by the database rules in
> `supabase/schema.sql`, not by hiding those values.

---

## Part 1: Create a Supabase project (5 minutes)

1. Go to [supabase.com](https://supabase.com) and click **Start your project**. Sign up (signing
   up with GitHub is easiest).
2. Click **New project**.
   - **Name:** `babywise`
   - **Database password:** click **Generate a password** and save it in your password manager.
     You won't need it in the app.
   - **Region:** pick the one closest to you (for example *East US*).
   - Click **Create new project** and wait a minute or two.
3. Create the table that stores each user's list:
   - In the left sidebar, click **SQL Editor**, then **New query**.
   - Open [`supabase/schema.sql`](../supabase/schema.sql) from this repo, copy **all** of it, and
     paste it in.
   - Click **Run**. You should see "Success. No rows returned".
4. Find your two public values. Click the **Connect** button at the top of the dashboard (or go to
   **Project Settings > API Keys**). Keep this tab open. You need:
   - **Project URL**, which looks like `https://abcdefghijkl.supabase.co`
   - **Publishable key**, which starts with `sb_publishable_`
     (older projects call it the **anon / public** key, which also works).

   Do **not** use the `secret` or `service_role` key anywhere in the app.

5. Find your **Callback URL**: in the sidebar go to **Authentication > Sign In / Providers**, click
   **Google**, and copy the **Callback URL (for OAuth)**. It looks like
   `https://abcdefghijkl.supabase.co/auth/v1/callback`. Leave this page open; you'll come back.

## Part 2: Create Google sign-in credentials (10 minutes)

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in with your Google
   account.
2. At the top, click the project picker, then **New project**. Name it `Babywise` and click
   **Create**. Make sure it's selected at the top afterwards.
3. Search for **Google Auth Platform** in the top search bar and open it. Click **Get started**.
   - **App name:** `Babywise`
   - **User support email:** your email
   - **Audience:** choose **External**
   - **Contact information:** your email
   - Agree to the policy and click **Create**.
4. In the left menu, click **Audience**. Under **Test users**, click **Add users** and add your own
   Gmail address (and anyone else who will test, like your sister).
   - While the app is in "Testing" mode, **only these test users can sign in**. That's fine for now.
   - When you're ready for anyone to sign in, click **Publish app** on this page. Because the app
     only asks for name and email, Google usually doesn't need a long review.
5. In the left menu, click **Clients**, then **Create client**.
   - **Application type:** **Web application** (yes, even for the iPhone app, because the sign-in
     goes through Supabase's web page).
   - **Name:** `Babywise Supabase`
   - Under **Authorized redirect URIs**, click **Add URI** and paste the **Callback URL** from
     Part 1, step 5.
   - Click **Create**.
6. A box shows your **Client ID** and **Client secret**. Copy both (there's also a download
   button). Treat the secret like a password.

## Part 3: Connect Google to Supabase (3 minutes)

1. Back in Supabase, on **Authentication > Sign In / Providers > Google**:
   - Turn on **Enable Sign in with Google**.
   - Paste the **Client ID** into **Client IDs**.
   - Paste the **Client secret** into **Client Secret (for OAuth)**.
   - Click **Save**.
2. In the sidebar, go to **Authentication > URL Configuration**.
   - **Site URL:** `http://localhost:8081`
   - Under **Redirect URLs**, click **Add URL** and add each of these, one at a time:

     | URL | What it's for |
     | --- | --- |
     | `http://localhost:8081/**` | The app in your Mac's browser |
     | `exp://**` | The app in **Expo Go** on your iPhone |
     | `babywise://**` | The real app later (TestFlight / App Store) |

   - Click **Save**.

   If you rename the app and change `scheme` in `app.json`, update the `babywise://**` line too.

## Part 4: Put your values in the app (2 minutes)

1. In the project folder, copy the example file:

   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and replace the two placeholder values with your **Project URL** and
   **Publishable key** from Part 1, step 4:

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=https://abcdefghijkl.supabase.co
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

3. Restart the dev server so it reads the new file (press `Ctrl+C`, then):

   ```bash
   npx expo start --clear
   ```

4. Check that git is ignoring the file. This should print `.env.local`:

   ```bash
   git check-ignore .env.local
   ```

## Part 5: Try it

- **iPhone (Expo Go):** scan the QR code, tap **Continue with Google**, pick your account, and you
  should land on the checklist with "Hi, *your name*". Mark something as "got it", close Expo Go
  completely, open it again, and it should still be checked.
- **Mac browser:** press `w` in the terminal. Sign in the same way. Your checklist should match the
  phone, because it's saved to your account.
- In Supabase, **Table Editor > user_lists** shows one row per user. **Authentication > Users**
  shows who has signed up.

## If something goes wrong

| What you see | What to check |
| --- | --- |
| "Google sign-in isn't set up yet" | `.env.local` is missing or misnamed, or you didn't restart with `--clear`. |
| Google says **"Access blocked: app has not completed verification"** or **"Error 403: access_denied"** | Add your Gmail as a **test user** (Part 2, step 4), or publish the app. |
| Google says **"redirect_uri_mismatch"** | The Callback URL in Google (Part 2, step 5) doesn't exactly match Supabase's. |
| After picking your account, you end up on `localhost:3000` or a blank page | The redirect URL isn't in Supabase's list (Part 3, step 2). Check `exp://**` is there. |
| Signed in, but a pink "Couldn't save" message appears | You haven't run `supabase/schema.sql` yet (Part 1, step 3). |
| Works on Wi-Fi at home, not elsewhere | Run `npx expo start --tunnel`. The `exp://**` rule covers tunnel addresses too. |

## Does this need a development build?

No. Everything here works in **Expo Go** and in the browser. The sign-in opens Google in a secure
pop-up browser (Apple's standard sign-in sheet) and comes back to the app.

You'd only need a development build if you later want the **native** Google button (the one that
shows your Google accounts without a pop-up, using `@react-native-google-signin/google-signin`).
That's a nice-to-have, not needed for the App Store.

## Before the App Store

- Apple's rule 4.8: apps that offer Google sign-in usually must **also offer Sign in with Apple**
  (Supabase supports it too). Plan to add it before you submit.
- Apple also requires a way to **delete your account** from inside the app if users can create one.
- Your **privacy policy** and App Store "nutrition label" must now say you collect name, email,
  and the checklist/budget data, linked to the user's account.
