import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, UserProfile } from "../types";

type Client = SupabaseClient<Database>;

export async function getUserProfile(
  client: Client,
  userId: string
): Promise<UserProfile | null> {
  const { data, error } = await client
    .from("user_profiles")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null; // not found
    throw error;
  }
  return data;
}

export async function upsertUserProfile(
  client: Client,
  profile: Database["public"]["Tables"]["user_profiles"]["Insert"]
): Promise<UserProfile> {
  const { data, error } = await client
    .from("user_profiles")
    .upsert(profile, { onConflict: "user_id" })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateUserProfile(
  client: Client,
  userId: string,
  updates: Database["public"]["Tables"]["user_profiles"]["Update"]
): Promise<UserProfile> {
  const { data, error } = await client
    .from("user_profiles")
    .update(updates)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}
