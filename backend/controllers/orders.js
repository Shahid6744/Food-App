const Orders=require('../models/orders')
const Food=require('../models/foods')
exports.orders=async(req,res)=>{
     try {
        const {foodItem}=req.body
        if(!foodItem || foodItem.length===0){
            return res.status(400).send({message:'cart is empity'})
        }
        let totalPrice=0;
        let finalItem=[]
        for(const item of foodItem){
            const food=await Food.findById(item.foodId)
            if(!food){
                return res.status(404).send({ message:'Food is not Found'})
            }
            totalPrice +=food.price*item.quantity;
            finalItem.push({
                foodId:food._id,
                price:food.price,
                quantity:item.quantity
            })
        }
   
        const orders=new Orders({
            userId:req.user.id,
            foodItem:finalItem,
            totalPrice
        })
        await orders.save()
        res.status(201).send({message:'order is saved',orders})
     } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error'})
     }
}

exports.myOrder=async(req,res)=>{
    try {
        const orders=await Orders.find({userId:req.user.id})
        .populate('foodItem.foodId','name price,img')
        .sort({createdAt:-1})
        res.status(201).send(orders)
    } catch (error) {
        console.error(error)
        res.status(500).send({message:'internal error'})
    }
}