const { EventEmitter } = require("events");

const event = new EventEmitter();

//listen
// event.on("start", (data) => {
//   console.log("event called");
// });
// event.emit("start", {}); //fire


// event.on('start',(name,age)=>{
//     console.log(`${name},${age}`);
    
// })
// event.emit('start','deepak',20)

// setInterval(() => {
// event.emit('start','deepak',20) 
// }, 1000);


// event.on('callback',(cb)=>{
//     cb()
// })

// event.emit('callback',()=>{
//     console.log('callback function called');
    
// })


