const http = require("http");
const fs = require("fs");
const { create } = require("domain");
// create a server
const server = http.createServer();
server.listen(5000, () => {
  console.log("Server is listening on port 5000... http://localhost:5000");
});
// emit request event
server.on("request", (req, res) => {
  console.log("Request received");
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!");
});
// to test, open http://localhost:5000 in your browser

const server1 = http.createServer((req, res) => {
  console.log("Request received 1");
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!");
});
server1.listen(5001, () => {
  console.log("Server is listening on port 5001... http://localhost:5001");
});

const server2 = http.createServer((req, res) => {
  console.log("Request received 2 req---", req);
  console.log("Request received 2 req.url---", req.url);
  res.writeHead(200, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ message: "Hello, World!" }));
  res.end(`{ "message": "Hello, World!" }`);
});
server2.listen(5002, () => {
  console.log("Server is listening on port 5002... http://localhost:5002");
});

const server3 = http.createServer((req, res) => {
  console.log("Request received 3", req.url);
  // here 404 is error
  res.writeHead(404, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ message: "Hello, World!" }));
  res.end(`{ "message": "Not Found" }`);
});
server3.listen(5003, () => {
  console.log("Server is listening on port 5003... http://localhost:5003");
});

const server4 = http.createServer((req, res) => {
  console.log("Request received 4", req.url);
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home Page");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About Page");
  } else if (req.url === "/file") {
    const readstream = fs.createReadStream("./sample.mp4");
    res.writeHead(200, { "Content-Type": "video/mp4" });
    readstream.pipe(res);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Page Not Found");
  }
});
server4.listen(5004, () => {
  console.log("Server is listening on port 5004... http://localhost:5004");
});
