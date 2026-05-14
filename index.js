const express = require('express')
const app = express()
const port = 5500;

const name = 'Nurudeen'

app.set('view engine', 'ejs')

app.get('/welcome', (req, res)=>{
    res.send('Welcome  to my server')
})

app.get('/ejs', (req, res)=>{
    res.render('index', { name: 'Nurudeen'})
})

app.listen(port, ()=>{
    console.log('App  is listening on port 5500');
    
})

