import { serve } from "https://deno.land/std@0.203.0/http/server.ts";
import { join, resolve } from "https://deno.land/std@0.203.0/path/mod.ts";

const PORT = 8000;
const PUBLIC_DIR = resolve("public");

const handler = async (request: Request): Promise<Response> => {
  const url = new URL(request.url);
  const filePath = join(PUBLIC_DIR, url.pathname === "/" ? "index.html" : url.pathname);

  try {
    const file = await Deno.readFile(filePath);
    const contentType = filePath.endsWith(".html")
      ? "text/html"
      : filePath.endsWith(".css")
      ? "text/css"
      : filePath.endsWith(".js")
      ? "application/javascript"
      : "text/plain";

    return new Response(file, {
      status: 200,
      headers: { "Content-Type": contentType },
    });
  } catch {
    return new Response("404 Not Found", { status: 404 });
  }
};

console.log(`Server running on http://localhost:${PORT}`);
serve(handler, { port: PORT });