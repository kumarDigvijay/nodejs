const express =require('express')
const app =express ()
const customMeddleware =app.use((req,res,next)=>{
    console.log('middleware exceuted');
    next()
})
module.exports={
    customMeddleware
}