import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/LOgin'
import AdminDashboard from './pages/AdminDashboard'
import UserList from './pages/UserList'
import FoodItems from './pages/FoodItems'
import FoodList from './pages/FoodList'
import Updatefood from './pages/Updatefood'
import CustomerDashboard from './pages/CustomerDashboard'
import { CartProvider } from './components/CartContext'
import MyOrders from './pages/MyOrders'
import AllOrders from './pages/AllOrders'
import UpdateOrder from './pages/UpdateOrder'
import UserProfile from './pages/UserProfile'
import MainLayout from './Layout/MainLayout'
import AdminLayout from './Layout/AdminLayout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CartProvider>
      <BrowserRouter>
     <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route element={<AdminLayout/>}>
      <Route path='/admindashboard' element={<AdminDashboard/>}/>
      <Route path='/userlist' element={<UserList/>}/>
      <Route path='/fooditems' element={<FoodItems/>}/>
      <Route path='/foodlist' element={<FoodList/>}/>
      <Route path='/updatefood/:id' element={<Updatefood/>}/>
      <Route path='/allorder' element={<AllOrders/>}/>
      <Route path='/updateorder/:id' element={<UpdateOrder/>}/>
      </Route>
      
      
      <Route element={<MainLayout/>}>
      <Route path='/customerdashboard' element={<CustomerDashboard/>}/>
      <Route path='/myorder' element={<MyOrders/>}/>
      <Route path='/profile' element={<UserProfile/>}/>
      </Route>
     </Routes>
     </BrowserRouter>
    </CartProvider>
     
    </>
  )
}

export default App
