#!/usr/bin/env node
/**
 * Writes .env from process.env so Vite's loadEnv picks up Netlify/CI env vars at build time.
 * Netlify injects VITE_* vars into the build environment - this ensures they reach Vite.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;

if (url && key) {
  const content = `VITE_SUPABASE_URL=${url}\nVITE_SUPABASE_ANON_KEY=${key}\n`;
  const envPath = path.resolve(__dirname, '..', '.env');
  fs.writeFileSync(envPath, content);
  console.log('[env-for-build] Wrote Supabase env vars for build');
} else {
  console.warn('[env-for-build] VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not set - chat/Supabase may not work');
}
