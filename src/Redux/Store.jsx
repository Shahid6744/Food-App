import { configureStore } from "@reduxjs/toolkit";
import userReducer from './Slices/userSlice'
import foodReducer from './Slices/foodSlice'
import orderReducer from './Slices/OrderSlice'
const Store=configureStore({
    reducer:{
       user:userReducer,
       food:foodReducer,
       order:orderReducer
    }
})
export default Store