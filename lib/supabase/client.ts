import { createBrowserClient } from '@supabase/ssr'

export function createSupabaseClient() {
  process.env.NEXT_PUBLIC_SUPABASE_URL!
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
}
