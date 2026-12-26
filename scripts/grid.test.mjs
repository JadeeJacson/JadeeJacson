import test from "node:test";
import assert from "node:assert/strict";
import { calendar, plan, key, astar } from "./grid.mjs";
test("calendar ignores a partial week and fails on missing dates", () => {
  const html = Array.from(
    { length: 185 },
    (_, i) =>
      '<td data-level="' +
      (i % 5) +
      '" data-date="' +
      new Date(Date.UTC(2025, 0, 5 + i)).toISOString().slice(0, 10) +
      '">',
  ).join("");
  const cal = calendar(html);
  assert.equal(cal.from, "2025-01-05");
  assert.equal(cal.to, "2025-07-05");
  assert.equal(cal.levels.length, 182);
  assert.throws(() => calendar(html.replace("2025-03-01", "")));
});
test("A* prefers a short detour to a steep climb", () => {
  const levels = Array(182).fill(0);
  levels[key([2, 3])] = 4;
  assert.equal(astar(levels, [1, 3], [3, 3], 0, 25).length, 5);
});
test("route and arcade checkpoints on empty, dense and irregular terrain", () => {
  for (let n = 0; n < 80; n++) {
    const levels = Array.from({ length: 182 }, (_, i) =>
      n < 5 ? n : Math.abs(Math.floor(179 * Math.sin(i * n))) % 5,
    );
    const { path, gate } = plan(levels);
    assert.deepEqual(path[0], [0, 3]);
    assert.deepEqual(path.at(-1), [25, 2]);
    assert.deepEqual(path[gate], [13, 5]);
    assert.deepEqual(path[gate + 4], [17, 5]);
    path.forEach(([x, y], i) => {
      assert.ok(x >= 0 && x < 26 && y >= 0 && y < 7);
      if (i)
        assert.equal(
          Math.abs(x - path[i - 1][0]) + Math.abs(y - path[i - 1][1]),
          1,
        );
    });
  }
});
