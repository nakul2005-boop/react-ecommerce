import { createContext, useEffect, useState } from "react";

export const CartContext=createContext(null)

export function CartProvider({children}){

    const[cart,setCart]=useState([])

    useEffect(()=>{
        const savedcart=localStorage.getItem("cartdata")
        if(savedcart){
            setCart(JSON.parse(savedcart))
        }
    },[])

    function addToCart(product){
        const duplicate=cart.find(item=> item.id===product.id)
        if(duplicate){
            setCart(
                cart.map((item)=>item.id===product.id ? {...item, quantity:item.quantity+=1} : item
            ))
            
        }else{
            setCart((prevCart)=>[...prevCart,{...product,quantity:1}])
        }
        
    }

    function removeFromCart(id){
        setCart((prevCart)=>prevCart.filter(item=>item.id!==id))
    }

    function increaseQuantity(id){
        setCart(cart.map((item)=>item.id===id? {...item,quantity:item.quantity+=1}:{...item}))

    }

    function decreaseQuantity(id){
        const item=cart.find((item)=>item.id===id)

        if(item.quantity===1){
            removeFromCart(id)
        }
        else{
            setCart(cart.map((item)=>item.id===id? {...item,quantity:item.quantity-=1}:{...item}))
        }
    }


    useEffect(()=>{
        localStorage.setItem("cartdata",JSON.stringify(cart))
    },[cart])


    return(
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            increaseQuantity,
            decreaseQuantity
            }}>
            {children}
        </CartContext.Provider>
    )
}