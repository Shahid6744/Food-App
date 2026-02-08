
const User=require('../models/userSignup')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const Order=require('../models/orders')
exports.userSignup=async(req,res)=>{
    try {
      const  {name,email,password,role}=req.body
      console.log(req.body);
      if(!name ||!email||!password){
       return res.status(400).send({message:'all fields are required'})
      }
      const existuser=await User.findOne({email})
      if(existuser){
       return res.status(409).send({message:'user allready exist'})
      }
      const hashpassword=await bcrypt.hash(password,10)
      const user=new User({name,email,password:hashpassword,role})
      await user.save()
      res.status(201).send({
        message:'user is created successfully',
        name:name,
        email:email,
        role:user.role
      })
    } catch (error) {
        console.log(error)
        res.status(500).send({message:'internal server error'})
    }
}

exports.userLogin=async(req,res)=>{
     
    try {
        const {email,password}=req.body
        console.log('EMAIL:', email)
    console.log('PASSWORD:', password)
        const user= await User.findOne({email})
        if(!user){
            return res.status(401).send({message:'wrong credentials'})
        }
        console.log('DB PASSWORD:', user.password)
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
           return res.status(401).send({message:'wrong credentials'})
        }
        const token=jwt.sign(
            {id:user._id,role:user.role},
            process.env.USER_KEY,
            {expiresIn:'2d'}
        )
        res.status(200).send({
            message:'user logged in successfully',
            token,
            role:user.role,
            name:user.name,
            email:user.email
        })
    } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error',error: error.message})
    }
}

exports.getUser=async(req,res)=>{
    try {
        const users=await User.find()
        if(!users){
           return   res.status(401).send({message:'user not found'})
        }
        res.status(200).send({
            message:'user is fetched',
            users:users
        })
    } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error'})
    }
}

exports.deleteUser=async(req,res)=>{
    try {
        const userId=req.params.id
        const deleted=await User.findByIdAndDelete(userId)
        if(!deleted){
           return res.status(404).send({message:'User not found'})
        }
        res.status(200).send({message:'Your acount is deleted',userId})
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}

exports.allorders=async(req,res)=>{
    try {
        const orders=await Order.find()
        .populate('userId','name email')
        .populate('foodItem.foodId','name price img')
        .sort({createdAt:-1})
       return  res.status(200).send(orders)
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}

exports.editorder=async(req,res)=>{
    try {
       const orderId=req.params.id
        const orders=await Order.findById(orderId)
        if(!orders){
           return res.status(400).send({
                message:'foods not found',
            })
        }
        res.status(201).send({
            message:'orders gets',
            orders
        })
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
        

}
exports.updateorder=async(req,res)=>{
    try {
        const orderId=req.params.id
        const data={...req.body}
        const orders=await Order.findByIdAndUpdate({_id:orderId},data,{new:true})
        if(!orders){
            return res.status(404).send({message:'orders is not found'})
        }
        res.status(200).send({
            message:'order is updated'
        })
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}

exports.deleteorder=async(req,res)=>{
    try {
        const orderId=req.params.id
        const data=await Order.findByIdAndDelete(orderId)
        if(!data){
           return res.status(404).send({message:'data not found'})
        }
        res.status(201).send({message:'data is deleted'})
    } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error'})
    }
}

exports.getProfile=async(req,res)=>{
    try {
        const profile=await User.findById(req.user.id)
        if(!profile){
          return  res.status(404).send({message:'user profile is not found'})
        }
       return res.status(200).send({
            message:'user Profile is fetched',
            profile,
        })
    } catch (error) {
        console.log(error)
      return  res.status(500).send({message:'internal error'})
    }
}

exports.updateProfile=async(req,res)=>{
    try{
        if(!req.file){
       return res.status(404).send({message:'image not found'})
        }
       const user=await User.findByIdAndUpdate(
        req.user.id,
        {img:req.file.filename},
        {new:true}
       )
       res.status(200).send({
        message:'image is uploaded',
        user,
       })
   
    }
    catch(error){
       res.status(500).send({message:'internal error'})
    }
}
