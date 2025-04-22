import { serve } from "https://deno.land/std/http/server.ts";
import { join, resolve } from "https://deno.land/std/path/mod.ts";

const PORT = 8000;
const PUBLIC_DIR = resolve("public");

const server = serve({ port: PORT });
console.log(`Server running on http://localhost:${PORT}`);

for await (const request of server) {
  const url = request.url === "/" ? "/index.html" : request.url;
  const filePath = join(PUBLIC_DIR, url);

  try {
    const file = await Deno.open(filePath);
    const fileInfo = await Deno.stat(filePath);
    request.respond({
      status: 200,
      body: file,
      headers: new Headers({
        "Content-Length": fileInfo.size.toString(),
      }),
    });
  } catch {
    request.respond({ status: 404, body: "404 Not Found" });
  }
}