const { ObjectId, Timestamp } = require('bson')
const mongoose=require('mongoose')
const userSchema=mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String,
        required:true
    },
     password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['admin','customer'],
        required:true
    },
    img:{
        type:String,
        default:''
    },
    cart:[
        {
            foodId:{type:mongoose.Schema.Types.ObjectId,ref:'Food'},
            quantity:{type:Number,default:1}
        }
    ]
},{ timestamps: true })
module.exports=mongoose.model('User',userSchema)