import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { BOTTLE_FLIP_ID, previewEntries, rankBoard } from "./bottle-flip-preview";

describe("no-payout Bottle Flip showcase", () => {
  test("adds exactly 15 distinct invented names", () => {
    const rows = previewEntries(BOTTLE_FLIP_ID);
    assert.equal(rows.length, 15);
    assert.equal(new Set(rows.map((row) => row.profiles.username )).size, 15);
  });
  test("keeps all 15 showcase entries below real entries without changing the podium", () => {
    const real = [1, 16, 7, 12, 5, 5, 3].map((val) => ({ val }));
    const ranked = rankBoard(real, BOTTLE_FLIP_ID);
    assert.deepEqual(ranked.slice(0, 7).map((row) => row.val), [16, 12, 7, 5, 5, 3, 1]);
    assert.deepEqual(ranked.slice(7), previewEntries(BOTTLE_FLIP_ID));
    assert.deepEqual(real.map((row) => row.val), [1, 16, 7, 12, 5, 5, 3]);
  });
  test("no invented entry has a playable video", () => {
    assert.equal(previewEntries(BOTTLE_FLIP_ID).every((row) => row.video_path === ""), true);
  });
  test("leaves other challenges untouched", () => {
    assert.deepEqual(rankBoard([{ val: 5 }], "other-challenge"), [{ val: 5 }]);
  });
});