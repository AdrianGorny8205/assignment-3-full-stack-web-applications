/*
 * File: lib/supabase.ts
 * Authors: [Group member names]
 * Date: 2026-12-04
 * Description: Creates the single Supabase client used by the whole app.
 * Input: the NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * environment variables (from .env.local or Vercel). Processing: if both are
 * set, a client is created; otherwise null is exported so the page can show
 * a setup message instead of crashing. Output: `supabase` (client or null).
 */
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
