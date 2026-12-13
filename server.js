import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { CATEGORIES, RESUME_ITEMS, RESUME_PROFILE } from "./data/resumeData.js";
import { parseSearchParams, queryResumeItems } from "./lib/searchService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
}

function sendJson(res, statusCode, payload, cacheControl = "no-store") {
  setSecurityHeaders(res);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cacheControl
  });
  res.end(JSON.stringify(payload));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function serveStaticFile(reqPath, res) {
  const safePath = reqPath === "/" ? "/index.html" : reqPath;
  const decodedPath = decodeURIComponent(safePath);
  const candidate = path.resolve(PUBLIC_DIR, `.${decodedPath}`);

  if (candidate !== PUBLIC_DIR && !candidate.startsWith(PUBLIC_DIR + path.sep)) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }

  let filePath = candidate;
  try {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? "application/octet-stream";

    setSecurityHeaders(res);
    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": [".html", ".css", ".js"].includes(ext)
        ? "no-cache, must-revalidate"
        : "public, max-age=3600"
    });
    res.end(content);
  } catch (err) {
    if (err && (err.code === "ENOENT" || err.code === "ENOTDIR")) {
      sendJson(res, 404, { error: "Resource not found" });
      return;
    }
    sendJson(res, 500, { error: "Internal server error" });
  }
}

export async function handleRequest(req, res) {
  try {
    const method = req.method ?? "GET";
    const host = req.headers.host || "localhost";
    const requestUrl = new URL(req.url || "/", `http://${host}`);
    const pathname = requestUrl.pathname;

    if (method !== "GET" && method !== "HEAD") {
      sendJson(res, 405, { error: "Method not allowed" });
      return;
    }

    if (pathname === "/api/health") {
      sendJson(res, 200, {
        status: "ok",
        service: "live-query-filter-system",
        timestamp: new Date().toISOString(),
        totalItems: RESUME_ITEMS.length
      });
      return;
    }

    if (pathname === "/api/profile") {
      sendJson(res, 200, {
        profile: RESUME_PROFILE,
        categories: CATEGORIES
      });
      return;
    }

    if (pathname === "/api/search" || pathname === "/api/items") {
      const parsed = parseSearchParams(requestUrl.searchParams);
      if (parsed.delayMs > 0) {
        await sleep(parsed.delayMs);
      }
      const result = queryResumeItems(requestUrl.searchParams, RESUME_ITEMS);
      sendJson(res, 200, result);
      return;
    }

    if (pathname.startsWith("/api/")) {
      sendJson(res, 404, { error: "API endpoint not found" });
      return;
    }

    await serveStaticFile(pathname, res);
  } catch (error) {
    console.error("Unhandled request error:", error);
    sendJson(res, 500, { error: "Internal server error" });
  }
}

export function createAppServer() {
  return http.createServer(handleRequest);
}

const isDirectRun =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isDirectRun) {
  const port = Number.parseInt(process.env.PORT ?? "3000", 10) || 3000;
  const server = createAppServer();
  server.listen(port, () => {
    console.log(`Live Query Filter Resume App running at http://localhost:${port}`);
  });
}
