import React from 'react'
import LabelPrice from "./LabelPrice";
import QuantityContainer from "./QuantityContainer";

const CartItem = ({id,label,price,quantity,changeQuantity}) => {
  return (
    <div style={{display: "flex", 
                 gap: "60px",
                 margin: "10px", 
                 justifyContent: "space-between"
                 }}>
        <LabelPrice price={price} label={label}/>
        <QuantityContainer quantity={quantity} changeQuantity={changeQuantity} id={id}/>
    </div>
  )
}

export default CartItem