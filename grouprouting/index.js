const express = require("express");
const app = express();

//step 2
const front = require('./routes/front')
const admin = require('./routes/admin')

app.use(front)
app.use(admin)
//start3
app.use('/admin', admin)



//#  start 1
// app.get("/", (req, res) => {
//   res.send("<h1>home route</h1>");
// });

// app.get("/about", (req, res) => {
//   res.send("<h1>About route</h1>");
// });


//start 2
// app.get("/admin/dashboard", (req, res) => {
//   res.send("<h1>dashboard route</h1>");
// });
// app.get("/admin/profile", (req, res) => {
//   res.send("<h1>profile route</h1>");
// });

app.listen(3000, () => {
  console.log(`server is listen on 3000`);
});
