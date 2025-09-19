const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const { customMeddleware } = require("./middleware");
const app = express();

//middleware
// app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded());

// app.use((req,res,next)=>{
// console.log('hello world');
// console.log(req);
// console.log(res);
// process.exit()
// })



// app.get('/',(req,res)=>{
//html
// res.send('<h1>hello from express</h1>')

//json
// res.send({
// name:'digvijay'
// })

//file send
// res.sendFile(path.join(__dirname,'index.html'))
// })


// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });

// app.get("/about", (req, res) => {
//   res.sendFile(path.join(__dirname, "about.html"));
// });

// app.get("/contact", (req, res) => {
//   res.sendFile(path.join(__dirname, "contact.html"));
// });

// app.use((req, res, err) => {
//   res.status(400).sendFile(path.join(__dirname, "404.html"));
// });

//======================================================================
//query parameter
// app.get("/service/:id", (req, res, next) => {
//   // console.log(req.params);
//   res.send(`<h1>Service page  ${req.params.id}</h1>`);
// });

//optional parameter
app.get("/test/:id?", (req, res, next) => {
  // console.log(req.params);
  res.send(`<h1>Test page  ${req.params.id}</h1>`);
});
//===========================================================================

//form submit

// app.post("/data", (req, res, next) => {
  // console.log(req.body);
  // console.log(req.body.full_name);


// });
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "form.html"));
// });

// // ===============================================================================


// //use of next
// middleware 1
app.use((req, res, next) => {
  console.log("middleware 1 excecuted");
  console.log(`Request url: ${req.url}`);

  next(); //move to the next middleware
});


//route home
// app.get("/", (req, res, next) => {
//   console.log("serving index.html");
//   res.sendFile(path.join(__dirname, "index.html"));
// });

// //route about
// app.get("/about", (req, res, next) => {
//   console.log("serving about.html");
//   res.sendFile(path.join(__dirname, "about.html"));
// });

// //contact
// app.get("/contact", (req, res, next) => {
//   console.log("serving contact.html");
//   res.sendFile(path.join(__dirname, "contact.html"));
// });

// //404 handler
// app.use((req,res)=>{
//     res.status(404).sendFile(path.join(__dirname,'404.html'))
// })



//custommiddleware antoher file
app.get("/",customMeddleware, (req, res, next) => {
  console.log("serving index.html");
  res.sendFile(path.join(__dirname, "index.html"));
});

//route about
app.get("/about", (req, res, next) => {
  console.log("serving about.html");
  res.sendFile(path.join(__dirname, "about.html"));
});

//contact
app.get("/contact", (req, res, next) => {
  console.log("serving contact.html");
  res.sendFile(path.join(__dirname, "contact.html"));
});

//404 handler
app.use((req,res)=>{
    res.status(404).sendFile(path.join(__dirname,'404.html'))
})



app.listen(3000);
