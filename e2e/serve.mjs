import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

// Serve only the static export, with the same custom 404 fallback as Pages.
const root = new URL("../out/", import.meta.url);
const notFound = await readFile(new URL("404.html", root));
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    const file = new URL(pathname === "/" ? "index.html" : "." + pathname, root);
    if (file.href.startsWith(root.href)) {
      const content = await readFile(file);
      res.setHeader("Content-Type", types[extname(file.pathname)] ?? "application/octet-stream");
      res.end(content);
      return;
    }
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "ENOTDIR") {
      res.writeHead(500).end();
      return;
    }
  }
  res.writeHead(404, { "Content-Type": types[".html"] }).end(notFound);
}).listen(4173, "127.0.0.1");
