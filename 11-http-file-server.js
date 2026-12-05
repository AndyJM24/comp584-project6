//PRESENTATION http://localhost:8000/
const http = require("http");
const fs = require("fs");
const port = Number(process.argv[2]);
const filePath = process.argv[3];
const server = http.createServer(function (request, response) {
  // Open a new read stream for each request
  const file = fs.createReadStream(filePath);
  // End the connection if the response already started, or send an error
  file.on("error", function () {
    if (response.headersSent) {
      response.destroy();
      return;
    }
    response.statusCode = 500;
    response.end("Could not read the file.");
  });
  // Set the response to plain text and pipe the file to the browser
  response.setHeader("Content-Type", "text/plain; charset=utf-8");
  file.pipe(response);
});
server.listen(port);
