import { createServer } from "node:https";
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import selfsigned from "selfsigned";

// Load only regular export files before accepting requests. Request URLs never
// become filesystem paths, and symlinks are excluded.
const root = fileURLToPath(new URL("../out/", import.meta.url));
const assets = new Map<string, { body: Buffer; type: string }>();
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
};
async function load(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) await load(file);
    else if (entry.isFile())
      assets.set("/" + relative(root, file).split(sep).join("/"), {
        body: await readFile(file),
        type: types[extname(file)] ?? "application/octet-stream",
      });
  }
}
await load(root);
const missing = assets.get("/404.html");
if (!missing)
  throw new Error("Build the static export before running E2E tests.");
const certificate = await selfsigned.generate(
  [{ name: "commonName", value: "localhost" }],
  {
    keySize: 2048,
  },
);
let requests = 0;
const interval = setInterval(() => {
  requests = 0;
}, 1000);
interval.unref();
const server = createServer(
  { key: certificate.private, cert: certificate.cert },
  (req, res) => {
    if (++requests > 500) {
      res.writeHead(429).end();
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let path: string;
    try {
      path = new URL(req.url ?? "/", "https://localhost").pathname;
    } catch {
      res.writeHead(400).end();
      return;
    }
    // Response bodies come only from trusted preloaded export files.
    let response = missing;
    let status = 404;
    for (const [key, value] of assets) {
      if (key === path || (path === "/" && key === "/index.html")) {
        response = value;
        status = 200;
        break;
      }
    }
    res.writeHead(status, {
      "Content-Type": response.type,
      "Content-Length": response.body.length,
      "X-Content-Type-Options": "nosniff",
    });
    res.end(req.method === "HEAD" ? undefined : response.body);
  },
);
server.requestTimeout = 5000;
server.headersTimeout = 5000;
server.maxConnections = 32;
server.listen(4173, "127.0.0.1");
