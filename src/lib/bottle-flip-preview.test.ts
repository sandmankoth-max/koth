import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { BOTTLE_FLIP_ID, previewEntries, rankBoard } from "./bottle-flip-preview";

describe("no-payout Bottle Flip showcase", () => {
  test("adds exactly 12 distinct invented names", () => {
    const rows = previewEntries(BOTTLE_FLIP_ID);
    assert.equal(rows.length, 12);
    assert.equal(new Set(rows.map((row) => row.profiles.username)).size, 12);
  });
  test("inserts entries throughout the score ranking", () => {
    const ranked = rankBoard([16, 12, 7, 5, 5, 3, 1].map((val) => ({ val })), BOTTLE_FLIP_ID);
    assert.deepEqual(ranked.map((row) => row.val), [18, 16, 14, 12, 10, 9, 8, 7, 6, 5, 5, 4, 3, 3, 2, 2, 1, 1, 1]);
  });
  test("no invented entry has a playable video", () => {
    assert.equal(previewEntries(BOTTLE_FLIP_ID).every((row) => row.video_path === ""), true);
  });
  test("dates vary and are within the last 48 hours at the time requested", () => {
    const now = Date.parse("2026-12-02T02:30:00Z");
    const rows = previewEntries(BOTTLE_FLIP_ID);
    assert.equal(new Set(rows.map((row) => row.submitted_at)).size, 12);
    assert.equal(rows.every((row) => now - Date.parse(row.submitted_at) > 0 && now - Date.parse(row.submitted_at) < 48 * 3600000), true);
  });
  test("leaves other challenges untouched", () => {
    assert.deepEqual(rankBoard([{ val: 5 }], "other-challenge"), [{ val: 5 }]);
  });
});