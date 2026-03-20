

const autetification = async(req,res,next)=>{

   const{ data,body} = res.locals


     if(data.some((elm)=>{
         return elm.email === body.email && elm.password === body.password
     })){
      
        next()
       return
     }
     else{
        res.status(404).json({message:"person not found"})
     }

}


module.exports.autetification =autetification