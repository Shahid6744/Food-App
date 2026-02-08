import React from 'react';
import CustomerNavbar from '../components/CustomerNavbar';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

function MainLayout() {
  return (
    <>
     <CustomerNavbar/> 
     <Outlet/>
     <Footer/>
    </>
  );
}

export default MainLayout;
