import { join, normalize } from "node:path";

const rootDir = process.cwd();
const port = Number(process.env.PORT ?? "3000");

const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function extension(pathname: string): string {
  const index = pathname.lastIndexOf(".");
  return index === -1 ? "" : pathname.slice(index);
}

function resolvePath(pathname: string): string | null {
  const decoded = decodeURIComponent(pathname);
  const normalized = normalize(decoded).replace(/^([.][.][/\\])+/, "");
  const absolute = join(rootDir, normalized);

  if (!absolute.startsWith(rootDir)) {
    return null;
  }

  return absolute;
}

function asResponse(filePath: string): Response {
  const file = Bun.file(filePath);

  if (!file.exists()) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(file, {
    headers: {
      "content-type": contentTypes[extension(filePath)] ?? "application/octet-stream",
    },
  });
}

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = url.pathname === "/" ? "/README.md" : url.pathname;
    const resolved = resolvePath(pathname);

    if (!resolved) {
      return new Response("Bad Request", { status: 400 });
    }

    return asResponse(resolved);
  },
});

console.log(`Serving ${rootDir} at http://localhost:${port}`);
