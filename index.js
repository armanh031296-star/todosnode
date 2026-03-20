require('dotenv').config()
const fs = require("fs").promises
const path = require("path")
const express = require("express")
const { authRouter, apiRouter } = require('./routes')
const app = express()

const port = process.env.PORT || 5000
app.use(express.json())
app.use(express.static("pages"))

app.get("/",async(req,res,next)=>{

    res.status(200).set({"content-type":"text/html"})
    res.sendFile(path.join(path.resolve(),"pages","index.html"))

})

app.use("/auth",authRouter)
app.use("/api",apiRouter)

app.listen(port,()=>console.log(`port run on ${port} port`))