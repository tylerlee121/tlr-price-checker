server.js 
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("👟 Sneaker Price Checker API is running!");
});

app.get("/api/test", (req, res) => {
  res.json({ message: "API works!" });});
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running");});
git add server.js
git commit -m "add server file"
git push
