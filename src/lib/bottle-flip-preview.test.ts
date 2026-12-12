import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { BOTTLE_FLIP_ID, previewEntries, rankBoard, showcaseActivity } from "./bottle-flip-preview";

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
  test("sample scores are varied positive whole flip counts and never outrank real entries", () => {
    const samples = previewEntries(BOTTLE_FLIP_ID);
    assert.ok(samples.every((row) => Number.isInteger(row.val) && row.val > 0));
    assert.ok(new Set(samples.map((row) => row.val)).size > 1);
    const ranked = rankBoard([{ id: "real-lowest", val: 1 }], BOTTLE_FLIP_ID);
    assert.equal(ranked[0]?.id, "real-lowest");
    assert.deepEqual(ranked.slice(1), samples);
  });
  test("sample dates are varied, recent, and never in the future", () => {
    const now = Date.parse("2026-12-12T06:24:00Z");
    const rows = previewEntries(BOTTLE_FLIP_ID);
    assert.equal(new Set(rows.map((row) => row.submitted_at)).size, 15);
    assert.ok(rows.every((row) => {
      const age = now - Date.parse(row.submitted_at);
      return age > 0 && age < 7 * 24 * 3600000;
    }));
    assert.ok(rows.some((row) => now - Date.parse(row.submitted_at) < 24 * 3600000));
    assert.ok(rows.some((row) => now - Date.parse(row.submitted_at) > 5 * 24 * 3600000));
  });
  test("leaves other challenges untouched", () => {
    assert.deepEqual(rankBoard([{ val: 5 }], "other-challenge"), [{ val: 5 }]);
  });
  test("spreads all 15 sample names between real live activity entries", () => {
    const real = Array.from({ length: 7 }, (_, i) => ({ id: `real-${i}` }));
    const mixed = showcaseActivity(real, BOTTLE_FLIP_ID);
    assert.equal(mixed.length, 22);
    assert.deepEqual(mixed.filter((row) => row.id.startsWith("real-")), real);
    const positions = real.map((row) => mixed.findIndex((item) => item.id === row.id));
    assert.ok(positions[0]! > 0);
    assert.ok(positions[6]! < mixed.length - 1);
    assert.ok(positions.slice(1).every((position, i) => position - positions[i]! >= 2));
    assert.equal(mixed.filter((row) => row.id.startsWith("preview-")).length, 15);
  });
  test("sample activity is challenge-scoped and works with an empty feed", () => {
    assert.deepEqual(showcaseActivity([{ id: "real" }], "other"), [{ id: "real" }]);
    assert.deepEqual(showcaseActivity([], BOTTLE_FLIP_ID), previewEntries(BOTTLE_FLIP_ID));
  });
});