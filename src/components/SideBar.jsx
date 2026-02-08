import React from 'react';

function SideBar() {
  return (
    <>
    <div className='left-sidebar'>
    <a href="/admindashboard"><h5 style={{color:'#e85d00'}}>Dashboard</h5></a>
    <h5><a href={'/userlist'} style={{color:'#e85d00'}}>Users</a></h5>
    <h5><a href={'/fooditems'} style={{color:'#e85d00'}}>FoodItems</a></h5>
    <h5><a href={'/foodlist'} style={{color:'#e85d00'}}>FoodList</a></h5>
    <h5><a href={'/allorder'} style={{color:'#e85d00'}}>Orders</a></h5>
  </div>
    </>
  );
}

export default SideBar;
