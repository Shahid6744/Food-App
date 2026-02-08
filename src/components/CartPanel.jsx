import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { IoClose } from 'react-icons/io5';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { IoMdAdd } from "react-icons/io";
import { FaMinus } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { placeOrders } from '../Redux/Slices/OrderSlice';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
function Cartpanel({open,onClose}) {
    const {cart,decreaseqty,increaseqty,removeitem,clearCart}=useContext(CartContext)
    // console.log(cart)
    const navigate=useNavigate()
    const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0)
    const dispatch=useDispatch()
    if(!open) return null
    
    const handleCart=()=>{
        const foodItem=(cart.map(i=>({
        foodId:i._id,
        quantity:i.qty
    })))
    dispatch(placeOrders({foodItem,totalPrice:total})).unwrap()
    .then(()=>{
    Swal.fire({
        title: 'Success',
        text: 'Your order is placed successfully ',
        icon: 'success',
        confirmButtonColor: '#ff4d4f'
      })
     clearCart()
    onClose()
    navigate('/myorder')
    })
    .catch(()=>{
       Swal.fire({
        title: 'Failed',
        text: 'Failed to place order',
        icon: 'error',
        confirmButtonColor: '#ff4d4f'
      })
    })
    }

  return (
    <>
    
     <div className="panel">
        
            <div className='panel-top'><h2>Your Cart</h2>
            <IoClose onClick={onClose}/>
            </div>
            {cart.length==0?('Your cart is empty'):
            (cart.map((item)=>(
                
                <div className='cartitem' key={item._id}>
                 
                <img src={item.img} alt="img" />
                <div className='cartprice'>
                <p>{item.name}</p>
                <p>Price Rs:{item.price}</p>
                 </div>
                <div >
                    <button onClick={()=>decreaseqty(item._id)}><FaMinus /></button>
                    <span>{item.qty}</span>
                    <button onClick={()=>increaseqty(item._id)}><IoMdAdd /></button>
                </div>
                <RiDeleteBin6Line onClick={()=>removeitem(item._id)} className='removebtn'/>
                </div>
            )))}
            
            
            <h3>Total Rs:{total}</h3>
            {cart.length>0 &&(
            <button onClick={handleCart}>Place Order</button>
            )}
        </div>
    </>
  );
}

export default Cartpanel;
