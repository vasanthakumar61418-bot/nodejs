// file-system module
const fs = require("fs");

//write file (synchronous)
// fs.writeFileSync("test.txt", "Welcome to file system module");
// fs.writeFileSync("../1.intro/test.txt", "Welcome to file system module");
// console.log("File written successfully");

//read file (synchronous)
const data = fs.readFileSync("test.txt", "utf-8");
const data1 = fs.readFileSync("test.txt");
const data2 = fs.readFileSync("test.txt", { encoding: "base64" });
console.log("Read file successfully");
console.log("File content:");
console.log(data);
console.log(data1.toString());
// without encoding
console.log(data1, data2);
