const mongoose=require('mongoose')
const orderSchema=mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
    foodItem:[
        {
            foodId:{type:mongoose.Schema.Types.ObjectId,ref:'Food'},
            quantity:{type:Number},
            price:{type:Number}
        }
    ],
    totalPrice:{type:Number},
    status:{
        type:String,
        enum:['Pending','Delivered','Preparing','Cancelled'],
        default:'Pending'
    },
    paymentStatus:{
        type:String,
        enum:['Pending','Paid'],
        default:'Pending'
    },
    createdAt:{type:Date,default:Date.now}
})
module.exports=mongoose.model('Order',orderSchema)