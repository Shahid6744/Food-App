import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editOrder } from '../Redux/Slices/OrderSlice';

function UpdateOrder() {
        const [status,setStatus]=useState('')
        const [payment,setPayment]=useState('')
        const {id}=useParams()
        const dispatch=useDispatch()
        const navigate=useNavigate()
        useEffect(()=>{
            fetch(`http://localhost:4500/user/editorder/${id}`,{
                headers:{'Authorization':`Bearer ${localStorage.getItem('res-token')}`}
            })
            .then(res=>res.json())
            .then(data=>{
                setStatus(data.orders.status)
                setPayment(data.orders.paymentStatus)
         })
        
        },[id])
        const handleSubmit=(e)=>{
           e.preventDefault()
            const formdata = { status, paymentStatus: payment };
            dispatch(editOrder({id,formdata})).unwrap().then(()=>{
                navigate('/allorder')
            })
        }
  return (
    <>
      <div className="container">
        <div className="signup-form">
            <form onSubmit={handleSubmit}>
                <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="delivered">Deliverded</option>
            <option value="preparing">Preparing</option>
            <option value="cancelled">Cancelled</option>
            </select><br />
             <select value={payment} onChange={e=>setPayment(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            </select><br />
                <button type='submit'>Update Order</button>
            </form>
        </div>
      </div>
    </>
  );
}

export default UpdateOrder;
