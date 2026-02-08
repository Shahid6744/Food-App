const verifyAdmin=(req,res,next)=>{
    if(req.user.role !=='admin'){
       return res.status(403).send({message:'request is denied'})
    }
    next()
}
module.exports=verifyAdmin