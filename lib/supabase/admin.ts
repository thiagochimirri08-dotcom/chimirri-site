import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Client server-only com service role key. Ignora RLS.
// Usado só pelo webhook do WhatsApp (não tem sessão de usuário) e por lib/ai.ts.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { db: { schema: "chimirri" }, auth: { persistSession: false } }
  );
}
