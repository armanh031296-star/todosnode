const checkEmail = async(req,res,next)=>{
   const {data,body} = res.locals


   if(data.some(i=> i.email === body.email)){
   return res.status(404).set({"content-type":"application.json"}).json({message:"pereson with this email already been"})
   }
   next()

}


module.exports.checkEmail=checkEmail