import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteFood, getFood } from '../Redux/Slices/foodSlice';
import { Link } from 'react-router-dom';

function FoodList() {
    const foods=useSelector((state)=>state.food.food)
    console.log('foods:', foods, typeof foods);
    const loading=useSelector((state)=>state.food.loading)
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(getFood())
    },[dispatch])
    if(loading) return <p>Loading...</p>
  return (
    <>
       <div className="container">
              <h2 style={{textAlign:'center'}}>Food List</h2>
             {foods.length===0?(<p>Food not found</p>):(
               <div className="main-list">
                  <table>
                      <thead>
                         <tr> <th>Image</th><th>Name</th><th>Category</th><th>Description</th><th>Price</th> <th>Action</th></tr>
                      </thead>
                      <tbody>
      
                              {foods.map((list)=>(
                                  <tr key={list._id}>
                                  <td><img src={list.img} alt="" style={{ width: '60px', height: '60px', borderRadius: '5px' }}/></td>
                                  <td>{list.name}</td>
                                  <td>{list.category}</td>
                                  <td>{list.description}</td>
                                  <td>{list.price}</td>
                                  {/* <td>delete</td> */}
                                  <td><button onClick={()=>dispatch(deleteFood(list._id))}>Delete</button>
                                     <Link to={`/updatefood/${list._id}`}>Edit</Link></td>
                                  </tr>
                              ))}
                          
                      </tbody>
                  </table>
               </div>
             )} 
              
              
              </div> 
    </>
  );
}

export default FoodList;
