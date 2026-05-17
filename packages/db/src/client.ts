import { createClient as supabaseCreateClient } from "@supabase/supabase-js";
import type { SupabaseClientOptions } from "@supabase/supabase-js";
import type { Database } from "./types";

export function createClient(
  supabaseUrl: string,
  supabaseAnonKey: string,
  options?: SupabaseClientOptions<"public">
) {
  return supabaseCreateClient<Database>(supabaseUrl, supabaseAnonKey, options);
}
