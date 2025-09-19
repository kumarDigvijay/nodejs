const express = require("express");
const app = express();
const { engine } = require("express-handlebars");

app.engine("handlebars", engine());
app.set("view engine", "handlebars");

app.get("/", (req, res) => {
  res.render("index",{layout:false, title:'hello handlebars title', message:'message'});
});

// app.get("/", (req, res) => {
//   res.render("index",{title:'hello handlebars title', message:'message'});
// });
app.get("/about", (req, res) => {
  res.render("about",{title:'title handlebars'});
});

app.listen(3000, (req, res) => {
  console.log("server is listen 3000");
});
