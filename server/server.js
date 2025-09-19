//import http core module
const http = require("http");
const path = require("path");
const fs = require("fs");
//create server
let server = http.createServer((req, res) => {
  // console.log(req);
  // // process.exit()

  // res.setHeader("content-type", "text/html");
  //   res.write("<h1>hello world from Node.Js</h1>");
  //   res.end();
  // console.log(req.url);

  //   switch (req.url) {
  //     case "/":
  //       res.write("<h1>Home page</h1>");
  //       break;
  //     case "/about":
  //       res.write("<h1>About Page</h1>");
  //     break;
  //     default:
  //     res.write('<h1>404 page</h1>')
  //     break;
  //   }
  //   res.end()


  //   let data = "";
  //   switch (req.url) {
  //     case "/":
  //       data = fs.readFileSync(path.join(__dirname, "index.html"));
  //       res.end(data);
  //       break;
  //     case "/about":
  //       data = fs.readFileSync(path.join(__dirname, "about.html"));
  //       res.end(data);
  //       break;
  //     default:
  //     case "/404":
  //       data = fs.readFileSync(path.join(__dirname, "404.html"));
  //       res.end(data);
  //       break;
  //   }
  // console.log(req.method);


  //   let data = "";

  //   if (req.url === "/" && req.method === "GET") {
  //     let data = fs.readFileSync(path.join(__dirname, "form.html"));
  //     res.end(data);
  //   }

  //   if (req.url === "/data" && req.method === "POST") {
  //     let data = [];
  //     req.on("data", (chunk) => {
  //       data.push(chunk);
  //     });
  //     req.on("end", () => {
  //       let d = Buffer.concat(data).toString();
  //       fs.appendFileSync("data.txt", d);
  //     });
  //   }

  let data = {
    data0: [
      {
        count: 1,
        length: 1,
        skill: "Developer",
      },
      {
        count: 1,
        length: 1,
        skill: "programmer",
      },
    ],
    data1: [
      {
        count: 1,
        length: 1,
        skill: "Game Developer",
      },
    ],
    data2: [
      {
        count: 1,
        length: 1,
        skill: "app developer",
      },
    ],
  };

res.setHeader('content-type','application/json')
res.end(JSON.stringify(data))
});


// listen server
server.listen(process.env.PORT || 4000, () => {
  console.log(`server is running on port number ${process.env.PORT || 4000}`);
});
  