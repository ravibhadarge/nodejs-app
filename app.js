const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Node.js Docker App Working!"));

app.listen(3000, () => console.log("Running on port 3000"));
