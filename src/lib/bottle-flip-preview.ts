// Invented board entries for the owner's no-payout Bottle Flip showcase.
// These are deliberately not accounts, submissions, or payout records.
export const BOTTLE_FLIP_ID = "775d0032-c8c7-4d71-97a6-86b5bb5986c8";

const entries = [
  ["Mason Reed", "masonreed", 18, "2026-12-02T01:42:00Z"],
  ["Alex Chen", "alexchen", 14, "2026-12-01T22:18:00Z"],
  ["Jordan Blake", "jordanblake", 10, "2026-12-01T19:07:00Z"],
  ["Sam Rivera", "samrivera", 9, "2026-12-01T14:36:00Z"],
  ["Casey Brooks", "caseybrooks", 8, "2026-12-02T00:11:00Z"],
  ["Taylor Park", "taylorpark", 6, "2026-12-01T10:54:00Z"],
  ["Riley Hayes", "rileyhayes", 4, "2026-12-01T23:24:00Z"],
  ["Jamie Cole", "jamiecole", 3, "2026-11-30T21:16:00Z"],
  ["Drew Morgan", "drewmorgan", 2, "2026-12-01T17:43:00Z"],
  ["Avery Scott", "averyscott", 2, "2026-12-01T08:29:00Z"],
  ["Logan Ellis", "loganellis", 1, "2026-12-01T20:52:00Z"],
  ["Quinn Davis", "quinndavis", 1, "2026-11-30T23:48:00Z"],
] as const;

export function previewEntries(challengeId: string) {
  if (challengeId !== BOTTLE_FLIP_ID) return [];
  return entries.map(([display_name, username, val, submitted_at]) => ({
    id: `preview-${username}`,
    user_id: `preview-${username}`,
    self_reported_value: val,
    admin_verified_value: val,
    val,
    status: "verified" as const,
    video_path: "",
    submitted_at,
    admin_color: null,
    profiles: { display_name, username, avatar_url: null },
  }));
}

export function rankBoard<T extends { val: number }>(real: T[], challengeId: string) {
  return [...real, ...previewEntries(challengeId)].sort((a, b) => b.val - a.val);
}