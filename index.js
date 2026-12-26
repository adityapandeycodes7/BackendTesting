require('dotenv').config();
const express = require('express');
const app = express();

const port = 8080;

app.get("/", (req, res)=>{
    res.send("Welcome to the Backend Learning Process!");
})

app.get("/Home", (req, res)=>{
    res.send("It is the Home Page.");
})
app.get("/login", (req, res)=>{
    res.send("<h1>Login Please!</h1>");
})
app.listen(process.env.PORT, ()=>{
    console.log(`App is Listening to the port ${port}`);
})