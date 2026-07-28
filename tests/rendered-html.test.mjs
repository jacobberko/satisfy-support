import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);
const configSource = await readFile(
  new URL("../app/site-config.ts", import.meta.url),
  "utf8",
);
const supportEmail =
  configSource.match(/SUPPORT_EMAIL = "([^"]+)"/)?.[1] ?? "";
const hasPlaceholderEmail = supportEmail === "support@example.com";
const escapedSupportEmail = supportEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${pathname}-${process.pid}-${Date.now()}-${Math.random()}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://satisfy.example${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the finished home page and social metadata", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Quiet puzzles\./);
  assert.match(html, /Nothing following you\./);
  assert.match(html, /Offline by design/);
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/support"/);
  assert.match(html, /https?:\/\/[^"]+\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("renders the complete privacy policy", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Made to be played, not watched\./);
  assert.match(html, /July 28, 2026/);
  assert.match(html, /no accounts, advertisements, analytics, tracking tools/i);
  assert.match(html, /does not transmit information/i);
  assert.match(html, new RegExp(escapedSupportEmail));
});

test("renders support content and the configured contact address", async () => {
  const response = await render("/support");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /A calm place for help\./);
  assert.match(html, /Does Satisfy need an internet connection\?/);
  assert.match(html, new RegExp(`mailto:${escapedSupportEmail}`));
  assert.equal(
    /Replace before publishing/.test(html),
    hasPlaceholderEmail,
  );
});

test("removes every disposable starter artifact", async () => {
  const [page, layout, packageJson, config] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/site-config.ts", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(config, /SUPPORT_EMAIL = "[^"]+"/);
  await assert.rejects(
    access(new URL("app/_sites-preview/SkeletonPreview.tsx", projectRoot)),
  );
  await assert.rejects(
    access(new URL("app/_sites-preview/preview.css", projectRoot)),
  );
});
