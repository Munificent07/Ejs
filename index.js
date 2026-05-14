const express = require('express')
const app = express()
const port = 5000;
const users = []

const name = 'Nurudeen'

app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.get('/welcome', (req, res)=>{
    res.send('Welcome  to my server')
})

app.get('/ejs', (req, res)=>{
    res.render('index', { name: 'Nurudeen'})
})



app.get("/form", (req, res) => {
  res.render('form');
});

app.post('/submit', (req, res) =>{
  const user = req.body
  users.push(user)
  res.send('Form submitted Successfully')
  console.log(users)
})

app.listen(port, () => {
  console.log(`App  is listening on port ${port}`);
});
