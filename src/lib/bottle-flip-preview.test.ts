import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { BOTTLE_FLIP_ID, previewEntries, rankBoard, showcaseActivity } from "./bottle-flip-preview";

const fixtures = [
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
const source = fixtures.map(([display_name, username, flip_count, submitted_at], i) => ({ challenge_id: BOTTLE_FLIP_ID, display_name, username, flip_count, submitted_at, sort_order: i }));

describe("no-payout Bottle Flip showcase", () => {
  test("has no bundled fallback when shared content is empty", () => {
    assert.deepEqual(previewEntries(BOTTLE_FLIP_ID), []);
    assert.deepEqual(rankBoard([{ val: 2 }], BOTTLE_FLIP_ID), [{ val: 2 }]);
  });
  test("uses changed shared values without changing presentation rules", () => {
    const changed = source.map((row) => ({ ...row, flip_count: 9 }));
    assert.ok(previewEntries(BOTTLE_FLIP_ID, changed).every((row) => row.val === 9));
    assert.equal(rankBoard([{ id: "real", val: 1 }], BOTTLE_FLIP_ID, changed)[0]?.id, "real");
    assert.deepEqual(previewEntries(BOTTLE_FLIP_ID, source.map((row) => ({ ...row, challenge_id: "other" }))), []);
  });
  test("adds exactly 15 distinct invented names", () => {
    const rows = previewEntries(BOTTLE_FLIP_ID, source);
    assert.equal(rows.length, 15);
    assert.equal(new Set(rows.map((row) => row.profiles.username )).size, 15);
  });
  test("keeps all 15 showcase entries below real entries without changing the podium", () => {
    const real = [1, 16, 7, 12, 5, 5, 3].map((val) => ({ val }));
    const ranked = rankBoard(real, BOTTLE_FLIP_ID, source);
    assert.deepEqual(ranked.slice(0, 7).map((row) => row.val), [16, 12, 7, 5, 5, 3, 1]);
    assert.deepEqual(ranked.slice(7), previewEntries(BOTTLE_FLIP_ID, source));
    assert.deepEqual(real.map((row) => row.val), [1, 16, 7, 12, 5, 5, 3]);
  });
  test("no invented entry has a playable video", () => {
    assert.equal(previewEntries(BOTTLE_FLIP_ID, source).every((row) => row.video_path === ""), true);
  });
  test("sample scores are varied positive whole flip counts and never outrank real entries", () => {
    const samples = previewEntries(BOTTLE_FLIP_ID, source);
    assert.ok(samples.every((row) => Number.isInteger(row.val) && row.val > 0));
    assert.ok(new Set(samples.map((row) => row.val)).size > 1);
    const ranked = rankBoard([{ id: "real-lowest", val: 1 }], BOTTLE_FLIP_ID, source);
    assert.equal(ranked[0]?.id, "real-lowest");
    assert.deepEqual(ranked.slice(1), samples);
  });
  test("sample dates are varied, recent, and never in the future", () => {
    const now = Date.parse("2026-12-12T06:24:00Z");
    const rows = previewEntries(BOTTLE_FLIP_ID, source);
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
    const mixed = showcaseActivity(real, BOTTLE_FLIP_ID, source);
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
    assert.deepEqual(showcaseActivity([], BOTTLE_FLIP_ID, source), previewEntries(BOTTLE_FLIP_ID, source));
  });
});