import React, { useContext, useState } from 'react';
import { CartContext } from './CartContext';
import Cartpanel from './Cartpanel';
import { TfiShoppingCartFull } from "react-icons/tfi";
import mask from '../assets/food-logo.png';
import { RiLogoutCircleLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { Link, useNavigate } from 'react-router-dom';
function CustomerNavbar() {
    const {cart}=useContext(CartContext)
    const [opencart,setOpencart]=useState(false)
    const navigate=useNavigate()
    const token=localStorage.getItem('res-token')
    const isLoggedIn=!!token
    const handleLog =()=>{
        localStorage.removeItem('res-token')
        // navigate('/login')
    }

  return (
    <>
      <div className="container-nav">
        <div className="main-nav">
          <div>
            <a href=""><img src={mask} alt="img" className='logo-img'/></a>
            <h3> Food Alert</h3>
          </div>
            <div >
                <span className="cart-count">{cart.length}</span>
                {isLoggedIn?(
                  <button onClick={handleLog} style={{color:'#e85d00'}}>Log Out</button>
                ):(<a href="/login"><button style={{color:'#e85d00'}}>Log In</button></a>)}
                  <a href="/"><button style={{color:'#e85d00'}}><b>SignUp</b></button></a>                
                <Link to={'/profile'} className='link-icon'><CgProfile className='last-icon'/></Link> 
                <h2 className='cart-icon' onClick={()=>setOpencart(true)} style={{cursor:'pointer'}}><TfiShoppingCartFull /></h2>
                               
            </div>
        </div>
      </div>
      <Cartpanel open={opencart} onClose={()=>setOpencart(false)}/>
        
    </>
  );
}

export default CustomerNavbar;
