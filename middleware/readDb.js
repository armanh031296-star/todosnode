const fs = require("fs").promises
const path = require("path")


const readDb = (filepath)=>{
return async(req,res,next)=>{

    try{
        const data = JSON.parse(await fs.readFile(filepath,"utf-8"))
     
        res.locals.data = data

        next()
    }
    catch(err){
        res.status(500).set({"content-type":"application/json"}).json(err)
    }

}
}

module.exports.readDb =readDb