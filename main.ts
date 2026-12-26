// Embervale entry point (Node 22.18+).
// The game itself is a single self-contained index.html with zero dependencies.
// Running this file starts a tiny static server so the game can be played in a
// desktop browser; opening index.html directly also works fully offline.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 8080);

const server = createServer(async (req, res) => {
  const path = req.url === "/" ? "/index.html" : req.url ?? "/index.html";
  if (path !== "/index.html" && path !== "/README.md") {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found");
    return;
  }
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, {
      "content-type": path.endsWith(".html") ? "text/html; charset=utf-8" : "text/markdown; charset=utf-8",
    });
    res.end(body);
  } catch {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("Failed to load game");
  }
});

server.listen(port, () => {
  console.log(`Embervale running at http://localhost:${port}/`);
});
