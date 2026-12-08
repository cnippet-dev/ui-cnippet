import { spawn } from "node:child_process";
import { createRequire } from "node:module";

// Crawls the site from "/" and fails on any internal link that does not
// resolve. With no argument it serves the local build (`next build` first);
// pass a URL to crawl a running site: `bun run links:check https://ui.cnippet.dev`.
const PORT = 4010;
const origin = (process.argv[2] ?? `http://localhost:${PORT}`).replace(
  /\/$/,
  "",
);

const server = process.argv[2]
  ? null
  : spawn(
      process.execPath,
      [
        createRequire(import.meta.url).resolve("next/dist/bin/next"),
        "start",
        "--port",
        String(PORT),
      ],
      { stdio: "ignore" },
    );

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(origin, { redirect: "manual" });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error(`${origin} did not start`);
}

// path → the page that first linked to it
const seen = new Map<string, string>([["/", "(start)"]]);
const queue = ["/"];
const broken: string[] = [];

function enqueue(href: string, from: string) {
  const url = new URL(href, origin + from);
  // Build assets are checked by the build itself.
  if (url.origin !== origin || url.pathname.startsWith("/_next/")) return;
  if (seen.has(url.pathname)) return;
  seen.set(url.pathname, from);
  queue.push(url.pathname);
}

async function visit(pathname: string) {
  const res = await fetch(origin + pathname, { redirect: "manual" });
  const location = res.headers.get("location");
  if (res.status >= 300 && res.status < 400 && location) {
    enqueue(location, pathname);
  } else if (!res.ok) {
    broken.push(
      `${res.status} ${pathname} (linked from ${seen.get(pathname)})`,
    );
  } else if (res.headers.get("content-type")?.includes("text/html")) {
    // Anchors only: `data-href` and <link>/<style> hrefs are not navigation.
    const anchors = (await res.text()).matchAll(/<a\s[^>]*?\shref="([^"#]+)/g);
    for (const [, href] of anchors) {
      enqueue(href.replaceAll("&amp;", "&"), pathname);
    }
  }
}

try {
  await waitForServer();
  while (queue.length) {
    await Promise.all(queue.splice(0, 16).map(visit));
  }
} finally {
  server?.kill();
}

// A crawl that finds almost nothing means the crawler broke, not that the site is clean.
if (seen.size < 20) {
  console.error(
    `❌ Only ${seen.size} URL(s) found from ${origin}; crawl is broken`,
  );
  process.exit(1);
}
if (broken.length) {
  console.error(
    `❌ ${broken.length} broken internal link(s):\n${broken.sort().join("\n")}`,
  );
  process.exit(1);
}
console.log(`✅ ${seen.size} internal URLs checked, none broken`);
