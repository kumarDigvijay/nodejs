const express =require('express')
const router =express.Router()

//step2
// router.get("/admin/dashboard", (req, res) => {
//     res.send("<h1>dashboard route</h1>");
//   });
//   router.get("/admin/profile", (req, res) => {
//     res.send("<h1>profile route</h1>");
//   });


//start 3
router.get("/dashboard", (req, res) => {
    res.send("<h1>dashboard route</h1>");
  });
  router.get("/profile", (req, res) => {
    res.send("<h1>profile route</h1>");
  });
  module.exports =router