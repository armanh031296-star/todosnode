const express = require("express")
const { readBody, readDb, checkEmail, writeDb, autetification } = require("../middleware")
const path = require("path")
const fs = require("fs").promises
const usersJSON = path.join(path.resolve(),"db","users.json")
const authRouter = express.Router()


authRouter.post("/register",readBody("register"),readDb(usersJSON),checkEmail,writeDb(usersJSON),async(req,res,next)=>{

    res.status(200).set({"content-type":"application/json"}).json({message:"person added"})
})


authRouter.post("/login",readDb(path.join(path.resolve(),"db","users.json")),readBody("login"),autetification,async(req,res,next)=>{
    await fs.writeFile(path.join(path.resolve(),"db","auth.json"),JSON.stringify(res.locals.body))
    res.status(200).set({"content-type":"application/json"}).json({message:"welcome"})

})


authRouter.get("/user",readDb(path.join(path.resolve(),"db","auth.json")),async(req,res,next)=>{
const {data} = res.locals
console.log(data)
    res.status(200).set({"content-type":"application/json"}).json(data)

})

authRouter.delete("/user/:email",readDb(path.join(path.resolve(),"db","auth.json")),async(req,res,next)=>{
  const{data}=res.locals

  const{email}= req.params
  console.log(email)
  if(data.email === email){
    await fs.writeFile(path.join(path.resolve(),"db","auth.json"),JSON.stringify([]))
    res.status(200).json({message:"logOut"})
    return
  }
  res.status(500).json({message:"you are not user"})
})


module.exports.authRouter=authRouter