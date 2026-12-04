import { createClient } from "@supabase/supabase-js";

// Create a single supabase client for interacting with your database
const apiUrl = process.env.REACT_APP_API_URL!;
const apiKey = process.env.REACT_APP_API_KEY!;

export const supabase = createClient(apiUrl, apiKey);
