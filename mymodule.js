const fs = require("fs");
const path = require("path");
// Export the function so another file can call it using require()
module.exports = function filterFiles(directory, extension, callback) {
  fs.readdir(directory, function (error, names) {
    if (error) {
      callback(error);
      return;
    }
    const matches = names.filter(function (name) {
      return path.extname(name) === "." + extension;
    });
    // The first argument is null because the directory read succeded
    callback(null, matches);
  });
};