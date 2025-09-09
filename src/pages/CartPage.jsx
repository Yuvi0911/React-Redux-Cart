import React from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem'

const CartPage = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);

  return (
    <div>
      <h1>Cart</h1>
      {
        cartItems.length === 0 ? (
            <p>Cart is empty</p>
        ) : (
            cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
            ))
        )
      }
    </div>
  )
}

export default CartPage
