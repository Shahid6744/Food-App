const mongoose=require('mongoose')
const connectiondb=async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/restaurant')
        console.log('mongoose is connected')
    } catch (error) {
        console.log('mongoose is not connected')
    }
}
module.exports=connectiondb


// process.env.MONGO_URI