// Zero-dependency static server for Railway. Serves ./public on $PORT.
// - www.nextleveltowing.ca and plain http redirect to https://nextleveltowing.ca (one canonical host for SEO)
// - /towing-midland serves towing-midland.html
// - unknown paths get 404.html with a real 404 status
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, "public");
const CANONICAL_HOST = "nextleveltowing.ca";
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8", ".webmanifest": "application/manifest+json"
};
const SECURITY = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Strict-Transport-Security": "max-age=31536000"
};

function send(res, req, status, file, ext) {
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(500).end("Server error"); return; }
    res.writeHead(status, {
      "Content-Type": TYPES[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" || ext === ".xml" || ext === ".txt" ? "no-cache" : "public, max-age=604800",
      ...SECURITY
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

function exists(file) {
  try { return fs.statSync(file).isFile(); } catch { return false; }
}

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400).end("Bad request"); return; }

  if (urlPath === "/health") { res.writeHead(200, { "Content-Type": "text/plain" }).end("ok"); return; }

  // One canonical origin: https://nextleveltowing.ca
  const host = (req.headers.host || "").toLowerCase().split(":")[0];
  const proto = req.headers["x-forwarded-proto"];
  const isOurDomain = host === CANONICAL_HOST || host === "www." + CANONICAL_HOST;
  if (isOurDomain && (host !== CANONICAL_HOST || proto === "http")) {
    res.writeHead(301, { Location: `https://${CANONICAL_HOST}${req.url}` }).end();
    return;
  }

  let file = path.normalize(path.join(ROOT, urlPath));
  if (!file.startsWith(ROOT)) { res.writeHead(403).end("Forbidden"); return; }
  if (urlPath.endsWith("/")) file = path.join(file, "index.html");
  else if (!path.extname(file) && exists(file + ".html")) file += ".html";

  if (exists(file)) send(res, req, 200, file, path.extname(file).toLowerCase());
  else send(res, req, 404, path.join(ROOT, "404.html"), ".html");
}).listen(PORT, "0.0.0.0", () => console.log(`Next Level Towing site on port ${PORT}`));
