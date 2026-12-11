import { createServer } from "node:http";

const greet = (name) => `Hello, ${name}!`;

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost:3000");
  console.log(req.method, req.url);

  // Home page
  if (req.method === "GET" && url.pathname === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(`
      <a href="/greet?name=Arun">Try GET</a>

      <form action="/greet" method="POST">
        <input name="name" placeholder="Enter your name" required>
        <button>Try POST</button>
      </form>
    `);
  }

  // GET: Read the name from the URL
  if (req.method === "GET" && url.pathname === "/greet") {
    const name = url.searchParams.get("name");
    return res.end(greet(name || "Guest"));
  }

  // POST: Read the name from the form
  if (req.method === "POST" && url.pathname === "/greet") {
    let body = "";
    req.setEncoding("utf8");

    req.on("data", (part) => {
      body += part;
    });

    req.on("end", () => {
      const name = new URLSearchParams(body).get("name");
      res.end(greet(name || "Guest"));
    });
    return;
  }

  res.writeHead(404);
  res.end("Page not found");
});

server.listen(3000, () => console.log("Open http://localhost:3000"));
