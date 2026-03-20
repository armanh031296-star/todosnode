const fs = require("fs").promises
const path = require("path")

const writeDb = (filepath)=>{
 return async (req,res,next)=>{
    try{
        const {data,body} = res.locals

        data.push(body)
     
      await fs.writeFile(filepath,JSON.stringify(data))
      next()

    }catch(err){
        res.status(500).json(err)
    }
 }
}


module.exports.writeDb =writeDb