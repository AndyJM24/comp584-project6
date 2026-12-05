const http = require("http");
const port = Number(process.argv[2]);
const server = http.createServer(function (request, response) {
  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET" });
    response.end();
    return;
  }
  // Add a base URL so Node can read the path and query string
  const url = new URL(request.url, "http://localhost");
  if (url.pathname !== "/api/parsetime" && url.pathname !== "/api/unixtime") {
    response.statusCode = 404;
    response.end();
    return;
  }
  // Read the ISO date from the query string and check that it is valid
  const iso = url.searchParams.get("iso");
  const time = new Date(iso);

  if (iso === null || Number.isNaN(time.getTime())) {
    response.statusCode = 400;
    response.end("Provide a valid ISO date.");
    return;
  }
  // Return clock values or milliseconds depending on the path
  let result;
  if (url.pathname === "/api/parsetime") {
    result = {
      hour: time.getHours(),
      minute: time.getMinutes(),
      second: time.getSeconds()
    };
  } else {
    result = { unixtime: time.getTime() };
}
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(result));
});
server.listen(port);