import React, { useContext } from "react";
import CartItems from "../Components/CartItems/CartItems";
import { ShopContext } from "../Context/ShopContext";

const Cart = () => {
  return (
    <div className="cartItem">
      <CartItems />
    </div>
  );
};

export default Cart;
