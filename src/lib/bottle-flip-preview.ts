// Invented board entries for the owner's no-payout Bottle Flip showcase.
// These are deliberately not accounts, submissions, or payout records.
export const BOTTLE_FLIP_ID = "775d0032-c8c7-4d71-97a6-86b5bb5986c8";

const entries = [
  ["ahen2", "ahen2", 6, "2026-12-12T05:24:00Z"],
  ["sammy", "sammy", 6, "2026-12-12T02:22:00Z"],
  ["rj7", "rj7", 5, "2026-12-11T21:20:00Z"],
  ["niko", "niko", 5, "2026-12-11T14:18:00Z"],
  ["j4x", "j4x", 4, "2026-12-11T07:16:00Z"],
  ["tomo", "tomo", 4, "2026-12-10T23:14:00Z"],
  ["eli8", "eli8", 3, "2026-12-10T11:12:00Z"],
  ["zay", "zay", 3, "2026-12-10T00:10:00Z"],
  ["milo3", "milo3", 3, "2026-12-09T11:08:00Z"],
  ["kc11", "kc11", 2, "2026-12-08T23:06:00Z"],
  ["lex", "lex", 2, "2026-12-08T10:04:00Z"],
  ["bryce2", "bryce2", 2, "2026-12-07T20:02:00Z"],
  ["qwin", "qwin", 1, "2026-12-07T05:00:00Z"],
  ["drew9", "drew9", 1, "2026-12-06T12:58:00Z"],
  ["jj23", "jj23", 1, "2026-12-05T20:56:00Z"],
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

// Presentation only: spread the same showcase names between real activity rows.
export function showcaseActivity<T>(real: T[], challengeId: string) {
  const samples = previewEntries(challengeId);
  const mixed: Array<T | (typeof samples)[number]> = [];
  for (let slot = 0; slot <= real.length; slot++) {
    const start = Math.floor(slot * samples.length / (real.length + 1));
    const end = Math.floor((slot + 1) * samples.length / (real.length + 1));
    mixed.push(...samples.slice(start, end));
    if (slot < real.length) mixed.push(real[slot]!);
  }
  return mixed;
}