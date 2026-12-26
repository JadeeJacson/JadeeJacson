// Join the public count tooltips to the calendar cells by id, independent of row order.
// Retain 26 columns ending on the latest Saturday visible to visitors.
export function calendar(html) {
  const days = new Map();
  const countsById = new Map();
  for (const [, id, value] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi,
  )) {
    countsById.set(
      id,
      value.toLowerCase() === "no" ? 0 : Number(value.replaceAll(",", "")),
    );
  }
  for (const [tag] of html.matchAll(/<td\b[^>]*>/gi)) {
    const date = tag.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = tag.match(/data-level="([0-4])"/)?.[1];
    if (!date || level === undefined) continue;
    const id = tag.match(/\sid="([^"]+)"/)?.[1];
    const count = countsById.get(id);
    if (
      !Number.isSafeInteger(count) ||
      Boolean(count) !== Boolean(Number(level))
    )
      throw Error("Missing or inconsistent contribution count for " + date);
    days.set(date, { count, level: Number(level) });
  }
  const end = new Date([...days.keys()].sort().at(-1));
  if (!Number.isFinite(+end)) throw Error("No contribution data");
  end.setUTCDate(end.getUTCDate() - ((end.getUTCDay() + 1) % 7));
  const date = (i) =>
    new Date(+end + (i - 181) * 86400000).toISOString().slice(0, 10);
  const entries = Array.from({ length: 182 }, (_, i) => days.get(date(i)));
  if (entries.includes(undefined)) throw Error("Missing days in calendar");
  return {
    from: date(0),
    to: date(181),
    levels: entries.map((d) => d.level),
    counts: entries.map((d) => d.count),
  };
}
export const key = ([x, y]) => 7 * x + y;
export function astar(levels, start, end, lo, hi) {
  const estimate = ([x, y]) => Math.abs(x - end[0]) + Math.abs(y - end[1]);
  const open = [{ p: start, path: [start], cost: 0, f: 0 }],
    seen = new Set();
  while (open.length) {
    open.sort((a, b) => a.f - b.f);
    const { p, path, cost } = open.shift(),
      [x, y] = p;
    if (seen.has(key(p))) continue;
    seen.add(key(p));
    if (!estimate(p)) return path;
    for (const n of [
      [x + 1, y],
      [x, y - 1],
      [x, y + 1],
      [x - 1, y],
    ]) {
      if (n[0] < lo || n[0] > hi || n[1] < 0 || n[1] >= 7) continue;
      const next = cost + 1 + 2 * Math.max(0, levels[key(n)] - levels[key(p)]);
      open.push({
        p: n,
        path: [...path, n],
        cost: next,
        f: next + estimate(n),
      });
    }
  }
  throw Error("No path");
}
export function plan(levels) {
  const first = astar(levels, [0, 3], [13, 5], 0, 13);
  const last = astar(levels, [17, 5], [25, 2], 17, 25);
  // The arcade section runs along a fixed runway before the gate.
  const path = [...first, [14, 5], [15, 5], [16, 5], ...last];
  return { path, gate: first.length - 1 };
}
