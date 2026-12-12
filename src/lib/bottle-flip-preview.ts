// Invented board entries for the owner's no-payout Bottle Flip showcase.
// These are deliberately not accounts, submissions, or payout records.
export const BOTTLE_FLIP_ID = "775d0032-c8c7-4d71-97a6-86b5bb5986c8";

export type ShowcaseEntry = {
  challenge_id: string;
  username: string;
  display_name: string;
  flip_count: number;
  submitted_at: string;
  sort_order: number;
};


export function previewEntries(challengeId: string, source: ShowcaseEntry[] = []) {
  if (challengeId !== BOTTLE_FLIP_ID) return [];
  return source.filter((entry) => entry.challenge_id === challengeId)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(({ display_name, username, flip_count: val, submitted_at }) => ({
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

export function rankBoard<T extends { val: number }>(real: T[], challengeId: string, source: ShowcaseEntry[] = []) {
  return [...[...real].sort((a, b) => b.val - a.val), ...previewEntries(challengeId, source)];
}

// Presentation only: spread the same showcase names between real activity rows.
export function showcaseActivity<T>(real: T[], challengeId: string, source: ShowcaseEntry[] = []) {
  const samples = previewEntries(challengeId, source);
  const mixed: Array<T | (typeof samples)[number]> = [];
  for (let slot = 0; slot <= real.length; slot++) {
    const start = Math.floor(slot * samples.length / (real.length + 1));
    const end = Math.floor((slot + 1) * samples.length / (real.length + 1));
    mixed.push(...samples.slice(start, end));
    if (slot < real.length) mixed.push(real[slot]!);
  }
  return mixed;
}