const { schemaLogin,schemaRegistration, schemaTodo } = require("../schema")



const readBody = (why)=>{
  return async(req,res,next)=>{

 
    if(why === "register"){

        try{
                const body = await schemaRegistration.validateAsync(req.body) 
                body.id = new Date().getTime()
                body.isDone = false
                res.locals.body  = body
                console.log(res.locals.body)
                next()
          }
       catch(err){

        res.status(404).json(err)

       }
        
    

     }


     else if (why === "login"){

        try{
                const body = await schemaLogin.validateAsync(req.body) 
                res.locals.body  = body
                next()
          }
       catch(err){

        res.status(404).json(err)

       }
        
    

     }

}
}



const readBodyTodo = async(req,res,next)=>{

  try{
    const body = await schemaTodo.validateAsync(req.body)
    res.locals.body=body
    next()
  }
  catch(err){
    res.status(500).json(err)
  }

}


module.exports.readBody = readBody

module.exports.readBodyTodo=readBodyTodo