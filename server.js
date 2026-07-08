const express = require("express");
const server = express();
const path = require("path");

server.use(express.static(path.join(__dirname, "public")));

server.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

server.listen(3000, function () {
  console.log("Server is running on port 3000");
});
