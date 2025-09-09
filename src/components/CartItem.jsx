import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart } from '../redux/cartSlice';

const CartItem = ({ item }) => {
    const dispatch = useDispatch();

  return (
      <div style={{ borderBottom: "1px solid gray", padding: "10px 0" }}>
      <h3>{item.name}</h3>
      <p>
        Quantity: {item.quantity} | Price: ${item.price}
      </p>
      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  )
}

export default CartItem
