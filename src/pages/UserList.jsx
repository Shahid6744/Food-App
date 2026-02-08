import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, fetchUser } from '../Redux/Slices/userSlice';

function UserList() {
    const users=useSelector((state)=>state.user.user)
    const loading=useSelector((state)=>state.user.loading)
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(fetchUser())
    },[dispatch])
    if(loading) return <p>Loading...</p>
  return (
    <>
     <div className="container">
        <h2 style={{textAlign:'center'}}>User List</h2>
       {users.length===0?(<p>User not found</p>):(
         <div className="main-list">
            <table>
                <thead>
                   <tr> <th>Name</th><th>Email</th><th>Created At</th><th>Role</th> <th>Action</th></tr>
                </thead>
                <tbody>

                        {users.map((list)=>(
                            <tr key={list._id}>
                            <td>{list.name}</td>
                            <td>{list.email}</td>
                            <td>{new Date(list.createdAt).toLocaleDateString()}</td>
                            <td>{list.role}</td>
                            <td onClick={()=>dispatch(deleteUser(list._id))} style={{cursor:'pointer'}}>Delete</td>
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

export default UserList;
