import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, BodyMeasurement } from "../types";

type Client = SupabaseClient<Database>;

export async function insertBodyMeasurement(
  client: Client,
  measurement: Database["public"]["Tables"]["body_measurements"]["Insert"]
): Promise<BodyMeasurement> {
  const { data, error } = await client
    .from("body_measurements")
    .insert(measurement)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getLatestBodyMeasurement(
  client: Client,
  userId: string
): Promise<BodyMeasurement | null> {
  const { data, error } = await client
    .from("body_measurements")
    .select("*")
    .eq("user_id", userId)
    .order("logged_at", { ascending: false })
    .limit(1)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw error;
  }
  return data;
}
