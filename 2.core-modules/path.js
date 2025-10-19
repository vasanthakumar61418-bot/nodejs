const path = require("path");
const filepath = "user/data/files/demo.js";
console.log("base name:", path.basename(filepath));
console.log("dir name:", path.dirname(filepath));
console.log("ext name:", path.extname(filepath));
console.log("parse:", path.parse(filepath));
console.log("join another method", __dirname + "\\user\\data\\files\\demo.js"); // windows
// /var/www/html/user/data/files/demo.js // linus
console.log("join:", path.join(__dirname, "user", "data", "files", "demo.js")); // cross platform
console.log("resolve:", path.resolve("user", "data", "files", "demo.js"));
console.log("is absolute:", path.isAbsolute(filepath));
