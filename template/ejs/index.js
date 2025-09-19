const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  // res.render('index')
  res.render("index", { title: "ejs title", message: "ejs message" });
});

app.listen(3000, (req, res) => {
  console.log("server is listen 3000");
});
