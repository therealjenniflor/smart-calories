import { createClient as supabaseCreateClient } from "@supabase/supabase-js";
import type { Database } from "./types";

export function createClient(supabaseUrl: string, supabaseAnonKey: string) {
  return supabaseCreateClient<Database>(supabaseUrl, supabaseAnonKey);
}
