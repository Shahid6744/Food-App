import { createContext, useState } from "react";
export const CartContext=createContext()
export function CartProvider({children}){
    const [cart,setCart]=useState([])

const handlecart=(item)=>{
    setCart((prev)=>{
        const data=prev.find((p)=>p.id===item._id)
        if(data){
            return prev.map((p)=>
            p.name===item.name?{...p,qty:p.qty +1}:p
            )
        }
        return [...prev,{...item,qty:1}]
    })
}  
const increaseqty=(_id)=>{
      setCart((prev)=>
    prev.map((item)=>
    item._id===_id?{...item,qty:item.qty+1}:item
    )
    )
  }
  const decreaseqty=(_id)=>{
      setCart((prev)=>
    prev.map((item)=>
    item._id===_id?{...item,qty:item.qty>1?item.qty-1:1}:item
    )
    )
  }
  const removeitem=(_id)=>{
    setCart((prev)=>prev.filter((item)=>item._id !=_id))
  }
   const clearCart=()=>setCart([])
        
    return (
    <CartContext.Provider value={{cart,handlecart,increaseqty,decreaseqty,removeitem,clearCart}}>
        {children}
    </CartContext.Provider>
)

}
