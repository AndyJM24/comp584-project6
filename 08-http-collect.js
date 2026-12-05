const http = require("http");
http.get(process.argv[2], function (response) {
  let contents = "";
  response.setEncoding("utf8");
  // Add each incoming chunk to the response
  response.on("data", function (chunk) {
    contents += chunk;
  });
  // Print the length and the full response 
  response.on("end", function () {
    console.log(contents.length);
    console.log(contents);
  });

  response.on("error", console.error);
}).on("error", console.error);