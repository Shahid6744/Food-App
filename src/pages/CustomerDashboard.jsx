import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteFood, getFood } from '../Redux/Slices/foodSlice';
import { CartContext } from '../components/CartContext';
import pizza from '../assets/pizza.jpg'
import burger from '../assets/burger.jpg'
import dessert from '../assets/dessert.jpg'
import biryani from '../assets/beryani.webp'
import salid from '../assets/salid10.jpg'
function CustomerDashboard() {
        const foods=useSelector((state)=>state.food.food)
        const [filterFood,setFilterFood]=useState([])
    console.log('foods:', foods, typeof foods);
    const loading=useSelector((state)=>state.food.loading)
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(getFood())
    },[dispatch])
    useEffect(()=>{
      setFilterFood(foods)
    },[foods])
       const handleCat = (category) => {
       const foodItem = foods.filter(item => item.category === category);
       setFilterFood(foodItem);
    };
    if(loading) return <p>Loading...</p>
    const {handlecart}=useContext(CartContext)
  return (
    <>
        <div className="container-customer">
                     <h2 style={{textAlign:'center'}}>Cuisines</h2>
                     <div className="cat-list">
                      <div className="main-icons" onClick={()=>handleCat('pizza')}>
                      <img src={pizza} alt='img' size={120}/>
                      <h2>Pizza</h2>
                    </div>
                    <div className="main-icons" onClick={()=>handleCat('burger')}>
                      <img src={burger} alt='img' size={120}/>
                      <h2>Burger</h2>
                    </div>
                    <div className="main-icons" onClick={()=>handleCat('desserts')}>
                      <img src={dessert} alt='img' size={120}/>
                      <h2>Desserts</h2>
                    </div>
                    <div className="main-icons" onClick={()=>handleCat('biryani')}>
                      <img src={biryani} alt='img' size={120}/>
                      <h2>Biryani</h2>
                    </div>
                    <div className="main-icons" onClick={()=>handleCat('salid')}>
                      <img src={salid} alt='img' size={120}/>
                      <h2>Salid</h2>
                    </div>
                     </div>
                     {filterFood.length==0?(<p>No Food Found of This Category</p>)
                     :(
                      <div className='food-list'>
                     {filterFood.map(item=>(
                      <div key={item._id}>
                                         <img src={item.img} alt="" />
                                         <h4>{item.name}</h4>
                                         <h5>{item.category}</h5>
                                         <h5>{item.description}</h5>
                                         <h5>Rs.{item.price}</h5>
                                         <button  onClick={()=>handlecart(item)}>Add to Cart</button>
                                         </div>
                     ))}
                     </div>
                     )
                    }
                     
                  
                     
                     
                     </div> 
    </>
  );
}

export default CustomerDashboard;
