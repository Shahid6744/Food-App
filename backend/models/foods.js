const mongoose=require('mongoose')
const foodShema=mongoose.Schema({
    name:{type:String, required:true },
    category:{type:String,required:true},
    img:{type:String},
    price:{type:Number,required:true},
    description:{type:String},
    isAvailibal:{type:Boolean,default:true}
},{timestamps:true})
module.exports=mongoose.model('Food',foodShema)