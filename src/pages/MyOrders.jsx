import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { myOrder } from '../Redux/Slices/OrderSlice';

function MyOrders() {
    const {order=[],loading}=useSelector(state=>state.order)
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(myOrder())
    },[dispatch])
  return (
    <>
      <h2 style={{textAlign:'center',color:'#e85d00'}}>Orders List</h2> <br />
      {order.length===0?(<p>No Order Found</p>):
      (order.map(orders=>(
        <div key={orders._id} className='order-list'>
          <p>OredrId : {orders._id}</p>
          <p>Status : {orders.status}</p>
          <p>Payment : {orders.paymentStatus}</p>
          <p>Total : Rs {orders.totalPrice}</p>

          {Array.isArray(orders.foodItem)&&
          orders.foodItem.map(item=>(
            <div key={item._id} className='food-item'>
               <p>{item.foodId?.name || 'Food Item Not Availible'}*{item.quantity}</p>
            </div>
          ))}
          <hr />
        </div>
      )))
}
    </>
  );
}

export default MyOrders;
