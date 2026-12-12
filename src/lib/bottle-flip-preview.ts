// Invented board entries for the owner's no-payout Bottle Flip showcase.
// These are deliberately not accounts, submissions, or payout records.
export const BOTTLE_FLIP_ID = "775d0032-c8c7-4d71-97a6-86b5bb5986c8";

const entries = [
  ["Mason Reed", "masonreed", 0, "2026-12-02T01:15:00Z"],
  ["Alex Chen", "alexchen", 0, "2026-12-02T02:15:00Z"],
  ["Jordan Blake", "jordanblake", 0, "2026-12-02T03:15:00Z"],
  ["Sam Rivera", "samrivera", 0, "2026-12-02T04:15:00Z"],
  ["Casey Brooks", "caseybrooks", 0, "2026-12-02T05:15:00Z"],
  ["Taylor Park", "taylorpark", 0, "2026-12-02T06:15:00Z"],
  ["Riley Hayes", "rileyhayes", 0, "2026-12-02T07:15:00Z"],
  ["Jamie Cole", "jamiecole", 0, "2026-12-02T08:15:00Z"],
  ["Drew Morgan", "drewmorgan", 0, "2026-12-02T09:15:00Z"],
  ["Avery Scott", "averyscott", 0, "2026-12-02T10:15:00Z"],
  ["Logan Ellis", "loganellis", 0, "2026-12-02T11:15:00Z"],
  ["Quinn Davis", "quinndavis", 0, "2026-12-02T12:15:00Z"],
  ["Cameron Lee", "cameronlee", 0, "2026-12-02T13:15:00Z"],
  ["Parker Lane", "parkerlane", 0, "2026-12-02T14:15:00Z"],
  ["Reese Carter", "reesecarter", 0, "2026-12-02T15:15:00Z"],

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
  return [...[...real].sort((a, b) => b.val - a.val), ...previewEntries(challengeId)];
}