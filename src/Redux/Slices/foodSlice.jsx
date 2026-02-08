import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const addFood=createAsyncThunk(
    'food/addFood',
    async(formdata,{rejectWithValue})=>{
         try {
            const token=localStorage.getItem('res-token')
            const res=await fetch('http://localhost:4500/food/addfood',{
                method:"POST",
                headers:{
                    'Authorization':`Bearer ${token}`,
                },
                body:formdata
            })
            const result=await res.json()
            if(!res.ok){
                return rejectWithValue(result.message)
            }
            return result;
         } catch (error) {
          return  rejectWithValue(error.message)
         }
    }
)
export const getFood=createAsyncThunk(
  'food/getFood',
  async(_,{rejectWithValue})=>{
    
         try {
            const token=localStorage.getItem('res-token')
            const res=await fetch('http://localhost:4500/food/getfood',{
                method:"GET",
                headers:{
                    'Authorization':`Bearer ${token}`,
                },
            })
            const result=await res.json()
            if(!res.ok){
                return rejectWithValue(result.message)
            }
            return result;
         } catch (error) {
          return  rejectWithValue(error.message)
         }
  }
)

export const editFood=createAsyncThunk(
    'foods/editFood',
    async({id,formdata},{rejectWithValue})=>{
        try {
            const token=localStorage.getItem('res-token')
            const res=await fetch(`http://localhost:4500/food/updatefood/${id}`,{
                method:'PUT',
                headers:{'Authorization':`Bearer ${token}`},
                body:formdata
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

export const deleteFood=createAsyncThunk(
    'foods/deleteFood',
    async(id,rejectWithValue)=>{
        try {
            const token=localStorage.getItem('res-token')
            const res=await fetch(`http://localhost:4500/food/deletefood/${id}`,{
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

export const foodSlice=createSlice({
        name:'food',
        initialState:{
             food:[],
             loading:false,
             error:null
        },
    extraReducers:(builder)=>{
              builder
              .addCase(addFood.pending,(state)=>{
                state.loading=true
              })
              .addCase(addFood.fulfilled,(state,action)=>{
                state.food=action.payload
                state.loading=false
              })
              .addCase(addFood.rejected,(state,action)=>{
                state.error=action.payload
                state.loading=false
              })
              .addCase(getFood.pending, (state) => {
              state.loading = true;
              })
              .addCase(getFood.fulfilled, (state, action) => {
              state.food = Array.isArray(action.payload.foods)
              ? action.payload.foods
              : [];
              state.loading = false;
              })
             .addCase(getFood.rejected, (state, action) => {
             state.error = action.payload;
             state.loading = false;
             })
             .addCase(deleteFood.pending, (state) => {
              state.loading = true;
              })
              .addCase(deleteFood.fulfilled, (state, action) => {
              state.food = state.food.filter(item=>item._id !==action.payload)
              state.loading=false
              })
             .addCase(deleteFood.rejected, (state, action) => {
             state.error = action.payload;
             state.loading = false;
             })
             
}
})

export default foodSlice.reducer
