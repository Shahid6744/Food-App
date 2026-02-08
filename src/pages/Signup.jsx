import React, { useState } from 'react';
import {useDispatch} from 'react-redux'
import { usersignup } from '../Redux/Slices/userSlice';
import { useNavigate } from 'react-router-dom';
function Signup() {
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const [formData,setFormData]=useState({
        name:'',
        email:'',
        role:'customer',
        password:'',
    })
    const handleChange=(e)=>{
        
      setFormData({...formData,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
      e.preventDefault()
      dispatch(usersignup(formData)).then((res)=>{
        if(res.meta.requestStatus==='fulfilled'){
            navigate('/login')
        }
      })
    }
    
  return (
    <>
    <div className="container-form">
       <div className='signup-form'>
         <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange}/>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange}/>
            <label htmlFor="role">Role</label>
            <select name="role" id="role" value={formData.role} onChange={handleChange}>
            <option value="admin">Admin</option>
            <option value="customer">Customer</option>
            </select>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" value={formData.password} onChange={handleChange}/>
            <button>Signup</button>
            <p>Already Register <a href={'/login'}>Login</a></p>
         </form>
      </div>
    </div>
      
    </>
  );
}

export default Signup;
