const filterFiles = require("./mymodule.js");
// Pass the directory and extension to the function from mymodule.js
filterFiles(process.argv[2], process.argv[3], function (error, names) {
  if (error) {
    console.error("Could not read the directory: " + error.message);
    process.exitCode = 1;
    return;
  }
  for (const name of names) {
    console.log(name);
  }
});