import { Pending } from "@mui/icons-material";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const placeOrders=createAsyncThunk(
    'order/saveOrder',
    async(payload,thunkApi)=>{
        
        try {
            const {foodItem,totalPrice}=payload
             const token=localStorage.getItem('res-token')
             console.log(token)
             const res=await fetch(`http://localhost:4500/orders/add`,{
              method:'POST',
             headers:{
                'content-type':'application/json',
                'Authorization': `Bearer ${token}`
            },
             body:JSON.stringify({foodItem,totalPrice})
      })
      const data=await res.json()
      if(!res.ok){
        return thunkApi.rejectWithValue('data not send')
      }
      return data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)
export const myOrder=createAsyncThunk(
    'order/myOrder',
    async(_,thunkApi)=>{
        try {
            const token=localStorage.getItem('res-token')
            const res=await fetch('http://localhost:4500/orders/myorder',{
                headers:{'Authorization':`Bearer ${token}`}
            })
            const data=await res.json()
            if(!res.ok){
                return thunkApi.rejectWithValue(data.message)
            }
            return data
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)

export const allOrders=createAsyncThunk(
    'order/allOrders',
    async(_,thunkApi)=>{
         try {
            const token=localStorage.getItem('res-token')
            const res=await fetch('http://localhost:4500/user/allorders',{
                headers:{'Authorization':`Bearer ${token}`
            }
            })
            const data=await res.json()
            if(!res.ok){
                return thunkApi.rejectWithValue(data.message)
                
            }
            return data
         } catch (error) {
            return thunkApi.rejectWithValue(error.message)
         }
    }
)
export const editOrder=createAsyncThunk(
    'order/editOrder',
    async({id,formdata},{rejectWithValue})=>{
        try {
            const token=localStorage.getItem('res-token')
            const res=await fetch(`http://localhost:4500/user/updateorder/${id}`,{
                method:'PUT',
                headers:{
                    'Content-Type': 'application/json',
                    'Authorization':`Bearer ${token}`
                },
                body:JSON.stringify(formdata)
            })
            const result=await res.json()
            if(!res.ok){
                return rejectWithValue(result.message)
            }
            return result
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)
export const deleteOrder=createAsyncThunk(
    'orders/deleteOrder',
    async(id,rejectWithValue)=>{
        try {
            const token=localStorage.getItem('res-token')
            const res=await fetch(`http://localhost:4500/user/deleteorder/${id}`,{
            method:'DELETE',
            headers:{'Authorization':`Bearer ${token}`},
        })
        const result=await res.json()
        if(!res.ok){
            return rejectWithValue(result.message)
        }
        return id
        } catch (error) {
           return rejectWithValue(error.message) 
        }
    }
)
export const orderSlice=createSlice({
    name:'orderPlace',
    initialState:{
        order:[],
        loading:false,
        error:null
    },
    extraReducers:(builders)=>{
        builders
        .addCase(placeOrders.pending,(state)=>{
            state.loading=true
        })
        .addCase(placeOrders.fulfilled,(state,action)=>{
            state.order.push(action.payload)
            state.loading=false
        })
        .addCase(placeOrders.rejected,(state,action)=>{
            state.error=action.payload
            state.loading=false
        })
        .addCase(myOrder.pending,(state)=>{
            state.loading=true
        })
        .addCase(myOrder.fulfilled,(state,action)=>{
            state.order=(action.payload)
            state.loading=false
        })
        .addCase(myOrder.rejected,(state,action)=>{
            state.error=action.payload
            state.loading=false
        })
        .addCase(allOrders.pending,(state)=>{
            state.loading=true
        })
        .addCase(allOrders.fulfilled,(state,action)=>{
            state.order=(action.payload)
            state.loading=false
        })
        .addCase(allOrders.rejected,(state,action)=>{
            state.error=action.payload
            state.loading=false
        })
        .addCase(deleteOrder.pending, (state) => {
         state.loading = true;
         })
        .addCase(deleteOrder.fulfilled, (state, action) => {
         state.order = state.order.filter(item=>item._id !==action.payload)
         state.loading=false
         })
        .addCase(deleteOrder.rejected, (state, action) => {
         state.error = action.payload;
         state.loading = false;
         })
        
    }
})
export default orderSlice.reducer