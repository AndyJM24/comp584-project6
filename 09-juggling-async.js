const http = require("http");
const urls = process.argv.slice(2);
const results = [];
let finished = 0;

// Start the requests together, can finish in any order
for (let i = 0; i < urls.length; i++) {
  http.get(urls[i], function (response) {
    let contents = "";
    response.setEncoding("utf8");
    response.on("data", function (chunk) {
      contents += chunk;
    });
    response.on("end", function () {
      // Save each response at the same index as its URL
      results[i] = contents;
      finished++;
      // Print the results in URL order after all requests finish
      if (finished === urls.length) {
        for (const result of results) {
          console.log(result);
        }
      }
    });

    response.on("error", console.error);
  }).on("error", console.error);
}