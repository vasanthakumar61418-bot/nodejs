const fs = require("fs");

// write file asynchrously
fs.writeFile(
  "asyncTest.txt",
  "Welcome to file system module Asynchrously",
  (err) => {
    if (err) throw err;
    console.log("File written successfully");
  },

  //read file asynchrously
  fs.readFile("asyncTest.txt", "utf-8", (err, data) => {
    if (err) throw err;
    console.log("File read successfully");
    console.log("File content:", data);
  })
);
console.log("File written processing");
