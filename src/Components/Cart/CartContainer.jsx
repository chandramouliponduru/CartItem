import React, { useState } from 'react'
import CartItem from './CartItem';
import Total from './Total';

let cartItems = [{id:1, label: "Noodles", price: 20, quantity: 2},
    {id:2, label: "Biriyani", price: 180, quantity: 2},
    {id:3, label: "Chicken", price: 120, quantity: 2}
]

const CartContainer = () => {

    //Always we have to use useState because in future cartitems maybe it will increase
    const [cart,setCart] = useState(cartItems);    //Parent useState or Initial useState

    const totalPrice = cart.reduce(function(bag,item){
        return(
            bag + item.price * item.quantity
        )
    },0); //Here 0 is the intial value

    const changeQuantity = (id,value) =>{
        let updateCart = cart.map((item)=>{
            let newQuantity = item.quantity + value;
            newQuantity = newQuantity > 0 ? newQuantity : 0;
            return item.id === id ? {...item, quantity: item.quantity + value} : item
        })
        setCart(updateCart);
    }

  return (
    <div>
        {cart.map((item)=>{
            return(
                <CartItem key = {item.id} {...item} changeQuantity={changeQuantity}/>
            )
        })}
        <Total totalPrice={totalPrice}/>
    </div>
  )
}

export default CartContainer