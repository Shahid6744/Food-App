import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { allOrders, deleteOrder } from '../Redux/Slices/OrderSlice';
import { Link } from 'react-router-dom';

function AllOrders() {
    const {loading,order:orders=[]}=useSelector(state=>state.order)
    
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(allOrders())
    },[dispatch])
  return (
    <>
      <h2 style={{textAlign:'center'}}>All Orders</h2>
      {orders.length==0?(<p>No Order Found</p>):
        (<div className='main-list'>
          <table>
  <thead>
    <tr>
      <th>UserId</th>
      <th>Customer</th>
      <th>Item</th>
      <th>Total</th>
      <th>Payment</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {orders.map(ord => (
      <tr key={ord._id}>
        <td>{ord.userId._id}</td>
        <td>{ord.userId?.name || 'user deleted'}</td>
        <td>
          {ord.foodItem.map(i => (
            <div key={i.foodId?._id}>
              {i.foodId?.name || 'item deleted' }*{i.quantity}
            </div>
          ))}
        </td>
        <td>{ord.totalPrice}</td>
        <td>{ord.paymentStatus}</td>
        <td>{ord.status}</td>
        <td>
          <button><Link to={`/updateorder/${ord._id}`}>Edit</Link></button>
          <button onClick={()=>dispatch(deleteOrder(ord._id))} style={{cursor:'pointer'}}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
        </div>)

      }
    </>
  );
}

export default AllOrders;
