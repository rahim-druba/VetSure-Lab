# AI Chatbot Setup (Groq)

The VetSure Lab AI assistant uses Groq's Llama model via a Supabase Edge Function. The API key is kept server-side for security.

## Configure Groq API Key

1. Open your **Supabase project** → Project Settings → Edge Functions:
   https://supabase.com/dashboard/project/bhcgkvvcpadzqsbxhfnw/settings/functions
2. Go to **Project Settings** → **Edge Functions**
3. Under **Secrets**, add:
   - **Name**: `GROQ_API_KEY`
   - **Value**: Your Groq API key (e.g. `gsk_...`)

Or use the Supabase CLI (if installed):
```bash
supabase secrets set GROQ_API_KEY=your_groq_api_key_here --project-ref bhcgkvvcpadzqsbxhfnw
```

After setting the secret, the chatbot will work on:
- **Find Lab** (/locations) – nearest labs, vets, test prices
- **Vet Directory** – doctor info and locations
- **Services** – test selection and pricing
- **Contact / Forms** – contact info and support
