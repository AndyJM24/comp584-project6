const fs = require("fs");
const path = require("path");
const directory = process.argv[2];
const extension = "." + process.argv[3];

// readdir reads the directory and returns the names through a callback
fs.readdir(directory, function (error, names) {
  if (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }
  // extname returns the extension
  for (const name of names) {
    if (path.extname(name) === extension) {
      console.log(name);
    }
  }
});