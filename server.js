const express = require("express")

const app = express()//server instance create karna

app.get('/',(req,res)=>{//req = request and res = response
    res.send("Hello From Server")
})

app.get("/about",(req,res)=>{
    res.send("This is about Page")
})

app.get("/home",(req,res)=>{
    res.send("This is homepage")
})



app.listen(3000)//server start karna