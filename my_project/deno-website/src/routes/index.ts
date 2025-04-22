export function home() {
  return new Response(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="/styles.css">
        <title>Home</title>
    </head>
    <body>
        <h1>Welcome to the Deno Website!</h1>
        <script src="/script.js"></script>
    </body>
    </html>
  `, {
    headers: { "Content-Type": "text/html" },
  });
}