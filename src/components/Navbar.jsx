import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {

    const cartCount = useSelector((state) => state.cart.cartItems.reduce((total, item) => total + item.quantity, 0))

    return (
        <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
            <Link to="/">Product</Link>
            <Link to="/cart">Cart ({cartCount})</Link>
        </nav>
    )
}

export default Navbar;