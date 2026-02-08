const Foods=require('../models/foods')
exports.addfoods=async(req,res)=>{
    try {
        const {name,category,price,description}=req.body
        console.log('name', name)
        if(!name ||!category||!price){
            return res.status(400).send({message:'all fields are requireds'})
        }
        if(!req.file){
          return  res.status(400).send({message:'image is required'})
        }
        const newfood=new Foods({
            name,category,price,description,
            img: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
        })
        
        await newfood.save()
        res.status(201).send({
            message:'food is added',
            newfood,
        })
    } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error'})
    }
}

exports.getfood=async(req,res)=>{
    try {
       
        const foods=await Foods.find()
        res.status(200).send({
            message:'product is fetched successfully',
            foods,
        })
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}

exports.editfood=async(req,res)=>{
    try {
       const foodId=req.params.id
       console.log(foodId)
        const foods=await Foods.findById(foodId)
        if(!foods){
           return res.status(400).send({
                message:'foods not found',
            })
        }
        res.status(201).send({
            message:'foods gets',
            foods
        })
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
        

}
exports.updatefood=async(req,res)=>{
    try {
        const foodId=req.params.id
        const data={...req.body}
        
        if(req.file){
            data.img=`${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
        }
        const foods=await Foods.findByIdAndUpdate({_id:foodId},data,{new:true})
        if(!foods){
            return res.status(404).send({message:'foods is not found'})
        }
        res.status(200).send({
            message:'food is updated'
        })
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}
exports.deletefood=async(req,res)=>{
    try {
        const foodId=req.params.id
        const data=await Foods.findByIdAndDelete(foodId)
        if(!data){
           return res.status(404).send({message:'data not found'})
        }
        res.status(201).send({message:'data is deleted'})
    } catch (error) {
        res.status(500).send({message:'internal error'})
    }
}