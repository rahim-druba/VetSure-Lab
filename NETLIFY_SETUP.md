# Netlify Deployment Setup

For the chatbot and Supabase to work on Netlify, add **environment variables** in the Netlify dashboard.  
**Important:** For the AI chat, variables must be available to **Functions**. Set **Scope** to **All** (or at least include **Functions**).

## 1. Add environment variables

1. In Netlify: **Site configuration** → **Environment variables**.
2. Add these (or use **Import from .env** and paste from `env-netlify-copy-paste.txt`):

| Variable | Value | Notes |
|----------|--------|--------|
| `GROQ_API_KEY` | Your key from [console.groq.com](https://console.groq.com) | **Required for chat** |
| `VITE_SUPABASE_URL` | `https://your-project.supabase.co` | For auth/DB |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key | From Supabase → Project Settings → API |

3. **Set Scope for each variable to "All"** (or at least **Functions** for `GROQ_API_KEY`).  
   If Scope is only "Builds", the serverless function will not see the key and chat will show "Missing API key".

## 2. Redeploy (required after adding/changing variables)

- Go to **Deploys** → **Trigger deploy** → **Deploy site** (or **Clear cache and deploy site**).  
- Do **not** only click "Retry" on an old deploy; trigger a **new** deploy so the function gets the new env.

If the chatbot still shows "Missing API key", confirm `GROQ_API_KEY` has Scope **All** or **Functions**, then trigger a **new** deploy.
