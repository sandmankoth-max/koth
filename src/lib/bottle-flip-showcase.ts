import { supabase } from "@/integrations/supabase/client";
import { BOTTLE_FLIP_ID, type ShowcaseEntry } from "./bottle-flip-preview";

// Shared content only. Never insert showcase entries into real submissions.
export async function loadShowcaseEntries(challengeId: string): Promise<ShowcaseEntry[]> {
  if (challengeId !== BOTTLE_FLIP_ID) return [];
  const { data, error } = await supabase
    .from("challenge_showcase_entries")
    .select("challenge_id,username,display_name,flip_count,submitted_at,sort_order")
    .eq("challenge_id", challengeId)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}