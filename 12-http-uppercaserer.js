const http = require("http");
const port = Number(process.argv[2]);
const server = http.createServer(function (request, response) {
  // Accept POST requests and return 405 for other methods
  if (request.method !== "POST") {
    response.writeHead(405, { Allow: "POST" });
    response.end();
    return;
  }
  let body = "";
  request.setEncoding("utf8");
  // Collect the request body as each chunk arrives
  request.on("data", function (chunk) {
    body += chunk;
  });
  // Convert the full text to uppercase after the request ends
  request.on("end", function () {
    response.end(body.toUpperCase());
  });
});

server.listen(port);