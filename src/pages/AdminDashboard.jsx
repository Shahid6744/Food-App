import React, { useEffect, useState } from 'react';


function AdminDashboard() {
  const [name,setName]=useState('Admin')
  useEffect(()=>{
    const token=localStorage.getItem('res-token')
    fetch ('http://localhost:4500/user/profile',{
      headers:{'Authorization':`Bearer ${token}`}
    })
    .then(res=>res.json())
    .then(data=>
      setName(data.profile.name || 'user not found')
    )
    .catch(error=>console.log(error))
  },[])
  return (  
    <>
  <div className='main-content' style={{ padding: '20px' }}>
    <h1 style={{color:'#e85d00'}}>Welcome {name}</h1>
</div>

    </>
  );
}

export default AdminDashboard;
