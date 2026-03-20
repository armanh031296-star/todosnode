const getelementByid = async(req,res,next)=>{
    const{data}= res.locals 

    const{id} = req.params
   
    const elm = data.find(i => i.id === +id)

    if(elm){
        res.locals.elm = elm
        next()
        return
    }
    else{
       return res.status(404).set({"content-type":"application/json"}).json({message:"person with this id not found"})
    }
    
}

module.exports.getelementByid=getelementByid