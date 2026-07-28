import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pages = {
  home: new URL("../docs/index.html", import.meta.url),
  privacy: new URL("../docs/privacy/index.html", import.meta.url),
  support: new URL("../docs/support/index.html", import.meta.url),
};

test("exports public GitHub Pages routes without an application runtime", async () => {
  const [home, privacy, support] = await Promise.all(
    Object.values(pages).map((page) => readFile(page, "utf8")),
  );

  for (const html of [home, privacy, support]) {
    assert.doesNotMatch(html, /<script\b/i);
    assert.match(html, /\/satisfy-support\/assets\//);
    assert.doesNotMatch(html, /localhost|satisfy\.example/);
  }

  assert.match(home, /Quiet puzzles\./);
  assert.match(privacy, /Made to be played, not watched\./);
  assert.match(support, /A calm place for help\./);
  assert.match(
    support,
    /mailto:jacobberko5@gmail\.com/,
  );
});
