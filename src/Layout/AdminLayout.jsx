import React from 'react';
import CustomerNavbar from '../components/CustomerNavbar';
import SideBar from '../components/SideBar';
import { Outlet } from 'react-router-dom';

function AdminLayout() {
  return (
    <>
      <CustomerNavbar/>
      <div style={{ display: 'flex' }}>
      <SideBar/>
      <div style={{ flex: 1, padding: '20px', overflowX: 'auto' }}>
          <Outlet />
        </div>
      </div>
      
    </>
  );
}

export default AdminLayout;
