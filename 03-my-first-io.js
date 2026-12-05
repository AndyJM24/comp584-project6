const fs = require("fs");
// readFileSync waits for the file to finish reading, UTF-8 gives the text
const contents = fs.readFileSync(process.argv[2], "utf8");
// Every newline creates one extra piece everytime the text is split
console.log(contents.split("\n").length - 1);