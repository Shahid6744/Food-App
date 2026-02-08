import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFood } from '../Redux/Slices/foodSlice';
import { useNavigate } from 'react-router-dom';

function FoodItems() {
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const [img,setImg]=useState(null)
    const [data,setData]=useState({
        name:'',
        category:'',
        description:'',
        price:'',
    })
    const handleChange=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        const formdata=new FormData()
        formdata.append('name',data.name)
        formdata.append('category',data.category)
        formdata.append('description',data.description)
        formdata.append('price',data.price)
        formdata.append('img',img)
        dispatch(addFood(formdata)).then((res)=>{
            if(res.meta.requestStatus==='fulfilled'){
                navigate('/admindashboard')
            }else{
                alert ('not added')
            }
        })
    }
  return (
    <>
      <div className="container">
        <div className="signup-form">
            <form onSubmit={handleSubmit} encType='multipart/form-data'>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name"  onChange={handleChange}/>
                <label htmlFor="category">Category</label>
                <input type="text" name="category" id="category"  onChange={handleChange}/><br />
                <input type="file" name="img" id="img" onChange={(e)=>setImg(e.target.files[0])} />
                <label htmlFor="desc">Description</label>
                <input type="text" name="description" id="desc"  onChange={handleChange}/>
                <label htmlFor="price">Price </label>
                <input type="Number" name="price" id="price"  onChange={handleChange}/>
                <button type='submit'>Add Product</button>
            </form>
        </div>
      </div>
    </>
  );
}

export default FoodItems;
