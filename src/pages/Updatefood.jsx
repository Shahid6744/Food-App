import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editFood } from '../Redux/Slices/foodSlice';

function Updatefood() {
    const [name,setName]=useState('')
    const [img,setImg]=useState(null)
    const [category,setCategory]=useState('')
    const [description,setDescription]=useState('')
    const [price,setPrice]=useState('')
    const {id}=useParams()
    const dispatch=useDispatch()
    const navigate=useNavigate()
    useEffect(()=>{
        fetch(`http://localhost:4500/food/editfood/${id}`)
        .then(res=>res.json())
        
        .then(data=>{
          console.log(data)
            setName(data.foods.name)
            setDescription(data.foods.description)
            setCategory(data.foods.category)
            setPrice(data.foods.price)
     })
    },[id])
    
    const handleSubmit=(e)=>{
       e.preventDefault()
       const formdata=new FormData()
       if(img) formdata.append('img',img)
        formdata.append('name',name)
        formdata.append('description',description)
        formdata.append('category',category)
        formdata.append('price',price)
        dispatch(editFood({id,formdata})).unwrap().then(()=>{
            navigate('/foodlist')
        })
    }
  return (
    <>
      <div className="container">
        <div className="signup-form">
            <form onSubmit={handleSubmit} encType='multipart/form-data'>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name" value={name}  onChange={e=>setName(e.target.value)}/>
                <label htmlFor="category">Category</label>
                <input type="text" name="category" id="category" value={category}  onChange={e=>setCategory(e.target.value)}/>
                <input type="file" name="img" id="img"  onChange={(e)=>setImg(e.target.files[0])} />
                <label htmlFor="desc">Description</label>
                <input type="text" name="description" id="desc" value={description}  onChange={e=>setDescription(e.target.value)}/>
                <label htmlFor="price">Price </label>
                <input type="Number" name="price" id="price" value={price}  onChange={e=>setPrice(e.target.value)}/>
                <button type='submit'>Update Product</button>
            </form>
        </div>
      </div>
    </>
  );
}

export default Updatefood;
