const http = require("http");
const fs = require("fs");
let server = http.createServer((req, res) => {
  let stream = fs.createReadStream("test.txt", "utf-8");

  //small data
  stream.on("data", (chunk) => {   
    res.end(chunk);
  });

  stream.on("end", () => {
    res.end();
  });

  stream.on("error", (err) => {
    console.log(err.message);
  });

  //large data
  //   stream.on("open", () => {
  //     stream.pipe(res);
  //   });
});

server.listen(3000, () => {
  console.log("server is listen on 3000");
});
