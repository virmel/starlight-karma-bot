import configuration from "../configuration.ts";
import { join } from "node:path";

Bun.serve({
  port: configuration.port,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response("Hello :)");
    }

    if (url.pathname === "/ping") {
      return new Response("pong");
    }

    // Serve static files from dataDir
    try {
      const filePath = join(configuration.dataDir, url.pathname);
      const file = Bun.file(filePath);

      if (await file.exists()) {
        return new Response(file);
      }

      return new Response("Not Found", { status: 404 });
    } catch (_) {
      return new Response("Not Found", { status: 404 });
    }
  },
});
