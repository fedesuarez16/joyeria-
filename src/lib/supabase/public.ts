import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

/**
 * Cliente anónimo SIN cookies para leer el catálogo público.
 * Al no tocar cookies() no fuerza render dinámico y sus consultas se pueden cachear.
 * Solo ve lo que las policies RLS permiten a `anon`.
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
