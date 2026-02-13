# Netlify Deployment Setup

For the chatbot and Supabase features to work on Netlify, **you must add these environment variables** in the Netlify dashboard. The build uses a prebuild script that reads them and passes them to Vite.

## Steps

1. In Netlify, go to **Site configuration** → **Environment variables** → **Add a variable** → **Add a single variable**
2. Add these two variables (use **All** scopes so they apply to production and deploy previews):

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | `https://bhcgkvvcpadzqsbxhfnw.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

3. Find your anon key: Supabase Dashboard → **Project Settings** → **API** → **Project API keys** → copy the `anon` `public` key
4. **Trigger a new deploy**: **Deploys** → **Trigger deploy** → **Deploy site**

If the chatbot still shows "Chat service not configured", check the build logs for `[env-for-build]` to confirm the variables were detected.
