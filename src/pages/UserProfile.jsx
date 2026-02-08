import React, { useEffect, useState } from 'react';
import { SlUser } from "react-icons/sl";
import { FaCamera } from "react-icons/fa";
function UserProfile() {
     const token=localStorage.getItem('res-token')
    const [user,setUser]=useState(null)
    const [file, setFile] = useState(null)
    const [error, setError] = useState('');
    useEffect(()=>{
        const Profile=async()=>{
          try {
            const res = await fetch(`http://localhost:4500/user/profile`,{
            method:"GET",
            headers:{
                'content-type':'application/json',
                'Authorization':`Bearer ${token}`
            }
          })
         const result=await res.json()
         if(res.ok){
            setUser(result.profile)
         }else{
            setError(result.message)
         }
          } catch (error) {
            console.log('error in fetching')
          }
         
        }
        Profile()
    },[token])
 
      const Uploadimg=async()=>{
        if(!file){
          return alert('select image')
        }
        const formdata=new FormData()
        formdata.append('img',file)
         const res=await fetch(`http://localhost:4500/user/uploadimg`,{
            method:"PUT",
            headers:{
                'Authorization':`Bearer ${token}`
            },
            body:formdata
          })
          const data=await res.json()
           if (!res.ok) {
           throw console.log(data.message || 'Upload failed')
    }

            setUser(data.user)

      }
  return (
    <>
       <div className='profile'>
         <div className="main-card">              
                  <div className="student-list">
                    <div className='user-icon'>
                      {user?.img?(
                        <img src={`http://localhost:4500/uploads/${user.img}`} alt="img" 
                        />
                      ):(<SlUser size={200} />)}
                         <label style={{cursor:'pointer'}}>
                          <FaCamera />
                          <input type="file" hidden onChange={(e)=>setFile(e.target.files[0])} />
                          </label>
                          <button onClick={Uploadimg}>Upload Image</button>
                    </div>
                    <p><strong>User Name: </strong>{user?.name}</p>
                    <p><strong>Email: </strong>{user?.email}</p>
                    <p><strong>Role: </strong>{user?.role}</p>
                </div>
        
            
            </div>
      </div>
    </>
  );
}

export default UserProfile;
