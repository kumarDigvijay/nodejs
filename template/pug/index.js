const express = require("express");
const app = express();

app.set("view engine", "pug");
    
app.get("/", (req, res) => {
    res.render("index", {
        title: "title pug",
        message: "message pug",
    });
});

app.listen(3000, () => {
    console.log("server is listen port number 3000");
});
