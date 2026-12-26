import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { pinQuest } from "./pin-quest.mjs";

for (const path of ["README.md", "README.en.md"]) {
  test(path + " updates both map URLs, leaving the banner unchanged", () => {
    const current = readFileSync(path, "utf8");
    const a = "a".repeat(40),
      b = "b".repeat(40);
    const initial = pinQuest(current, a);
    const next = pinQuest(initial, b);
    assert.equal(next, pinQuest(next, b));
    assert.ok(!next.includes(a));
    for (const ext of ["gif", "png"]) {
      assert.ok(next.includes("/" + b + "/assets/quest." + ext));
      assert.ok(next.includes('"assets/boot.' + ext + '"'));
    }
    assert.throws(() => pinQuest(current.replace("quest.gif", "other.gif"), a));
    assert.throws(() => pinQuest(current, "main"));
  });
}
