const http = require("http");
// Make a GET request to the URL passed on the command line
http.get(process.argv[2], function (response) {
  // Read the response as UTF-8 text and print each chunk as it arrives
  response.setEncoding("utf8");
  response.on("data", function (chunk) {
    console.log(chunk);
  });
  response.on("error", console.error);
}).on("error", console.error);