import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const outputRoot = path.join(projectRoot, "docs");
const clientRoot = path.join(projectRoot, "dist", "client");
const basePath = "/satisfy-support";
const publicOrigin = "https://jacobberko.github.io";
const publicBase = `${publicOrigin}${basePath}`;

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("export", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function render(pathname) {
  const response = await worker.fetch(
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

  if (!response.ok) {
    throw new Error(`Unable to render ${pathname}: ${response.status}`);
  }

  return response.text();
}

function makeStatic(html, pathname) {
  const canonicalUrl =
    pathname === "/" ? `${publicBase}/` : `${publicBase}${pathname}/`;

  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/href="\/assets\//g, `href="${basePath}/assets/`)
    .replace(/href="\/privacy"/g, `href="${basePath}/privacy/"`)
    .replace(/href="\/support"/g, `href="${basePath}/support/"`)
    .replace(/href="\/"/g, `href="${basePath}/"`)
    .replace(
      /https?:\/\/[^"']+\/og\.png/g,
      `${publicBase}/og.png`,
    )
    .replace(
      /https?:\/\/[^"']+\/satisfy-icon\.png/g,
      `${publicBase}/satisfy-icon.png`,
    )
    .replace(
      "</head>",
      `<link rel="canonical" href="${canonicalUrl}"/></head>`,
    )
    .replace(/<\/html>[\s\S]*$/i, "</html>");
}

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

const routes = [
  { pathname: "/", directory: "" },
  { pathname: "/privacy", directory: "privacy" },
  { pathname: "/support", directory: "support" },
];

for (const route of routes) {
  const destination = path.join(outputRoot, route.directory);
  await mkdir(destination, { recursive: true });
  const html = makeStatic(await render(route.pathname), route.pathname);
  await writeFile(path.join(destination, "index.html"), html);
}

await cp(path.join(clientRoot, "assets"), path.join(outputRoot, "assets"), {
  recursive: true,
});
await cp(
  path.join(clientRoot, "og.png"),
  path.join(outputRoot, "og.png"),
);
await cp(
  path.join(clientRoot, "satisfy-icon.png"),
  path.join(outputRoot, "satisfy-icon.png"),
);
await writeFile(path.join(outputRoot, ".nojekyll"), "");

const exportedAssets = await readdir(path.join(outputRoot, "assets"));
if (!exportedAssets.some((asset) => asset.endsWith(".css"))) {
  throw new Error("Static export is missing its stylesheet.");
}

console.log(`Static site exported to ${outputRoot}`);
