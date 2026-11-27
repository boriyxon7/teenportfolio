import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase sozlamalari topilmadi. .env ichidagi VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY ni tekshiring.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);