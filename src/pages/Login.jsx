import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { userLogin } from '../Redux/Slices/userSlice';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [formData,setFormData]=useState({
        email:'',
        password:''
    })
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        dispatch(userLogin(formData)).then((res)=>{
            if(res.meta.requestStatus==='fulfilled'){
                const role=res.payload.role
                console.log(role)
                if(role==='admin'){
                    navigate('/admindashboard')
                }
                else if(role==='customer'){
                    navigate('/customerdashboard')
                }
                else{
                    navigate('/')
                }
    }})    
    }
  return (
    <>
      <div className="container-form">
        <div className='signup-form'>
         <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" onChange={handleChange}/>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" onChange={handleChange}/>
            <button>Login</button>
            <p>Go to <a href="/">Sign Up</a></p>
         </form>
      </div>
      </div>
    </>
  );
}

export default Login;
