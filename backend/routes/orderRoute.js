const express=require('express')
const router=express.Router()
const verifytoken=require('../middleware/auth')
const {orders,myOrder}=require('../controllers/orders')
router.post('/add',verifytoken,orders)
router.get('/myorder',verifytoken,myOrder)
module.exports=router