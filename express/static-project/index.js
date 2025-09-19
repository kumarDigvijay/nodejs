const express = require('express')
const path = require('path')
const app = express()

app.get('/', (req, res, next) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'))
})
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'contact.html'))
})

app.get('/error', (req, res, next) => {
    let err = new Error('something went wrong')
    err.status = 500
    next(err)
})
app.use((req, res, next) => {
    res.sendFile(path.join(__dirname, '404.html'))
})

app.use((err, req, res, next) => {
    res.sendFile(path.join(__dirname, '500.html'))
})


app.listen(3002, () => {
    console.log(`server is running on port 3001`);

})