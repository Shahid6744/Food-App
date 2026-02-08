const jwt=require('jsonwebtoken')
const verifytoken=async(req,res,next)=>{
    try {
        const authHeader=req.headers.authorization
        if(!authHeader){
           return res.status(401).send({message:'token is missing'})
        }
        const token=authHeader.split(' ')[1]
        const decoded=jwt.verify(token,process.env.USER_KEY)
        req.user=decoded
        next()
    } catch (error) {
    res.status(500).send({message:'Invalid or missing token'})
    }
}
module.exports=verifytoken