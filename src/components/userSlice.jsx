// import { Satellite } from "@mui/icons-material";
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// export const usersignup=createAsyncThunk(
//     'user/signup',
//     async(data,{rejectWithValue})=>{
//         try {
//             const res=await fetch('http://localhost:4500/user/signup',{
//                 method:'POST',
//                 headers:{'content-type':'application/json'},
//                 body:JSON.stringify(data)
//             })           
//            const result=await res.json()
//             if(!res.ok){
//              return   rejectWithValue(result.message || 'signup failed')
//             }
//             return result
//         } catch (error) {
//             return rejectWithValue(error.message)
//         }
//     },
// )
// export const userLogin=createAsyncThunk(
//     'user/login',
//     async(data,{rejectWithValue})=>{
//        try {
//         const res=await fetch('http://localhost:4500/user/login',{
//             method:'POST',
//             headers:{'content-type':'application/json'},
//             body:JSON.stringify(data)
//         })
//         const result=await res.json()
//         localStorage.setItem('res-token',result.token)
//         localStorage.setItem('user-role',result.role)
//         if(!res.ok){
//             return rejectWithValue(result.message)
//         }
//         console.log(result.message)
//         return result
        
//        } catch (error) {
//         return rejectWithValue(error.message)
//        }
//     }
// )
// export const fetchUser=createAsyncThunk(
//     'user/list',
//     async(_,{rejectWithValue})=>{
//       try {
//         const token=localStorage.getItem('res-token')
//         const res=await fetch('http://localhost:4500/user/getuser',{
//             method:"GET",
//             headers:{'content-type':'application/json',
//                 'authorization':`Bearer ${token}`
//             }
//         })
//         const result=await res.json()
//         console.log(result)
//         if(!res.ok){
//             return rejectWithValue(result.message)
//         }
//         return result.users
//       } catch (error) {
//         return rejectWithValue(error.message)
//       }
//     }
// )
// export const deleteUser=createAsyncThunk(
//     'user/delete',
//     async(userId,{rejectWithValue})=>{
//         const token=localStorage.getItem('res-token')
//        try {
//          const res=await fetch(`http://localhost:4500/user/delete/${userId}`,{
//             method:"DELETE",
//             headers:{
//                 'content-type':'application/json',
//                 'authorization':`Bearer ${token}`
//             }
          
//         })
//         const result=await res.json()
//         if(!res.ok)
//             return rejectWithValue(result.message)
//             return userId
//        } catch (error) {
//         return rejectWithValue(result.error)
//        }
//     }
// )
// export const signupSlice=createSlice({
//     name:'usersign',
//     initialState:{
//         user:[],
//         loading:false,
//         error:null,
//     },
//     reducer:{
//       logout:(state)=>{
//         state.user=[],
//         Satellite.isAuthenticated=false,
//         localStorage.removeItem('res-token')
//       }
//     },
//     extraReducers:(builder)=>{
//         builder
//         .addCase(usersignup.pending,(state)=>{
//             state.loading=true
//         })
//         .addCase(usersignup.fulfilled,(state,action)=>{
//             state.user=action.payload
//             state.loading=false
//         })
//         .addCase(usersignup.rejected,(state,action)=>{
//             state.loading=false
//             state.error=action.payload
//         })
//         .addCase(fetchUser.pending,(state)=>{
//             state.loading=true
//         })
//         .addCase(fetchUser.fulfilled,(state,action)=>{
//             state.user=action.payload
//              state.loading=false
//         })
//         .addCase(fetchUser.rejected,(state,action)=>{
//             state.loading=false
//             state.error=action.payload
//         })
//         .addCase(deleteUser.pending,(state)=>{
//             state.loading=true
//         })
//         .addCase(deleteUser.fulfilled,(state,action)=>{
//             state.user=state.user.filter(
//                 (u)=>u._id !==action.payload
//             )
//              state.loading=false
//         })
//         .addCase(deleteUser.rejected,(state,action)=>{
//             state.loading=false
//             state.error=action.payload
//         })
//     }
// })

        
 
// export const {logout}=signupSlice.actions
// export default signupSlice.reducer