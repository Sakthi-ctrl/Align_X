import { createClient } from "@supabase/supabase-js";

// Supabase API URL and Publishable Anon Key
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://edehqfobwzlrzrudxunm.supabase.co";

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_MsNF5QNDwf0jD-HrYysPdQ_7ER_XNfR";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
