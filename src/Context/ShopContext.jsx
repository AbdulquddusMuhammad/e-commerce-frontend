import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";
import Items from "../Components/Items/Items";
import CartItems from "../Components/CartItems/CartItems";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};

  for (let index = 0; index < all_product.length + 1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [cartItem, setCartItem] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItem((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1,
    }));
    console.log(cartItem);
  };

  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTtlCartAmt = () => {
    let ttlAmt = 0;
    for (const item in cartItem) {
      console.log(item);
      if (cartItem[item] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(item));
        ttlAmt += itemInfo.new_price * cartItem[item];
      }
    }
    return ttlAmt;
  };

  const getttlcrtitms = () => {
    let ttlitm = 0;
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        ttlitm += cartItem[item];
      }
    }
    return ttlitm;
  };

  const contextValue = { all_product, cartItem, addToCart, removeFromCart, getTtlCartAmt, getttlcrtitms };

  return <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>;
};

export default ShopContextProvider;
