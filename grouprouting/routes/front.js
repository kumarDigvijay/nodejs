const express = require("express");
const router = express.Router();


//start 2
router.get("/", (req, res) => {
  res.send("<h1>home route</h1>");
});

router.get("/about", (req, res) => {
  res.send("<h1>About route</h1>");
});

module.exports = router;
