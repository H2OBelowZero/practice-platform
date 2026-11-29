import "server-only";
import { supabaseServer } from "@/lib/supabase/server";

export type PublicSession = { id: string; name: string; duration_min: number; fee_cents: number; format: string };

/** The session catalogue is already public and contains no appointment or patient records. */
export async function listPublicSessions(client?: Awaited<ReturnType<typeof supabaseServer>>): Promise<PublicSession[] | null> {
  const sb = client ?? await supabaseServer();
  const { data, error } = await sb.from("session_types")
    .select("id, name, duration_min, fee_cents, format")
    .eq("active", true)
    .order("name");
  return error ? null : data ?? [];
}
