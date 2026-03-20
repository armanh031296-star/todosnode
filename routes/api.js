
const express = require("express")
const { readDb, getelementByid, readBody, readBodyTodo } = require("../middleware")
const path = require("path")
const fs = require("fs").promises
const apiRouter = express.Router()


apiRouter.get("/users",readDb(path.join(path.resolve(),"db","users.json")),async(req,res,next)=>{
res.status(200).set({"content-type":"application/json"}).json(res.locals.data)
})


apiRouter.get("/users/:id",readDb(path.join(path.resolve(),"db","users.json")),getelementByid, async(req,res,next)=>{
    res.status(200).set({"content-type":"application/json"}).json(res.locals.elm)
})



apiRouter.get("/todos",readDb(path.join(path.resolve(),"db","todos.json")),async(req,res,next)=>{
    res.status(200).set({"content-type":"application/json"}).json(res.locals.data)
})


apiRouter.delete("/todos/:id",readDb(path.join(path.resolve(),"db","todos.json")),getelementByid,async(req,res,next)=>{

    const{elm,data}=res.locals

    const newData = data.filter(todo=> todo.id !==elm.id)

     try{
        await fs.writeFile(path.join(path.resolve(),"db","todos.json"),JSON.stringify(newData))
        
        res.status(200).set({"content-type":"application/json"}).json({message:"todo deleted"})
        
     }
     catch(err){
        res.status(500).json(err)
     }
})


apiRouter.post("/todos",readBodyTodo,readDb(path.join(path.resolve(),"db","todos.json")),async(req,res,next)=>{

    const {body,data}=res.locals
    data.push(body)
    
     
    try{
        await fs.writeFile(path.join(path.resolve(),"db","todos.json"),JSON.stringify(data))

        res.status(200).set({"content-type":"application/json"}).json({message:"todo added"})
    }
    catch(err){
        res.status(500).json(err)
    }
})

apiRouter.put("/todos/:id",readDb(path.join(path.resolve(),"db","todos.json")),async(req,res,next)=>{

    const{data}=res.locals

    const body = req.body

    data.forEach((elm,ind,arr)=>{
        if(elm.id ===body.id){
            arr[ind] = body
        }
    })

    try{
        await fs.writeFile(path.join(path.resolve(),"db","todos.json"),JSON.stringify(data))
        res.status(200).set({'content-type':"application/json"}).json({message:"todos changed"})
    }
    catch(err){
        res.status(500).json(err)
    }

})

apiRouter.get("/home",async(req,res,next)=>{
    res.status(200).sendFile(path.join(path.resolve(),"pages","todos.html"))
})



module.exports.apiRouter = apiRouter