const fs = require("fs");
// readFile calls this function when the file read finishes or fails
fs.readFile(process.argv[2], "utf8", function (error, contents) {
  if (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }
  // Splitting at each newline creates one extra piece
  console.log(contents.split("\n").length - 1);
});