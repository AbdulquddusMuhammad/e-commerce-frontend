import React from "react";
import removeIcon from "../Assets/cart_cross_icon.png";
import { useContext } from "react";
import { ShopContext } from "../../Context/ShopContext";

const CartItems = () => {
  const { all_product, cartItem, removeFromCart, getTtlCartAmt } = useContext(ShopContext);

  return (
    <div className="CartItems my-[80px] mx-[60px]">
      <div className="cartitems-format-main grid grid-cols-[.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[70px] py-[10px] px-0 text-[#454545] text-[18px] font-bold">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr className="h-[3px] bg-[#e2e2e2] border-none" />
      {all_product.map((e, i) => {
        if (cartItem[e.id] > 0) {
          return (
            <div key={i} className="">
              <div className="cartItem-format  grid grid-cols-[.5fr_2fr_1fr_1fr_1fr_1fr] items-center gap-[70px] py-[10px] px-0 text-[#454545] text-[18px] font-normal">
                <img src={e.image} alt="   " className="cartItem-productIcon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className="cartitams-quantity border-1 border-[#ebebeb] p-4">{cartItem[e.id]}</button>
                <p>${e.new_price * cartItem[e.id]}</p>
                <img
                  src={removeIcon}
                  onClick={() => {
                    removeFromCart(e.id);
                  }}
                  alt=""
                  className="cartItems-remove-icon w-[15px] cursor-pointer"
                />
              </div>
              <hr className="h-[3px] bg-[#e2e2e2] border-none" />
            </div>
          );
        }
        return null;
      })}
      <div className="cartItems-down flex my-[50px] mx-0">
        <div className="cart-items-total flex flex-col mr-[100px] gap-[40px] flex-1">
          <h1>Cart totals</h1>
          <div className="">
            <div className="cartitems-totalitems flex justify-between py-[10px]">
              <p className="subtotal"></p>
              <p>${getTtlCartAmt()}</p>
            </div>
            <hr />
            <div className="cartitems-totalitems flex justify-between py-[10px]">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-totalitems flex justify-between py-[10px]">
              <h3>Total</h3>
              <h3>${getTtlCartAmt()}</h3>
            </div>
          </div>
          <button className="w-[150px] h-[58px] outline-none bg-[#ff5a5a] text-[#fff] text-[10px] font-bold cursor-pointer  ">PROCEED TO CHECKOUT</button>
        </div>
        <div className="cartitems-promo-code flex-1 text-[10px] font-medium">
          <p className="text-[#555]">If you have a Promo Code Enter It here</p>
          <div className="cartitems-promobox mt-[15px] pl-[20px] h-[58px] bg-[#eaeaea]">
            <input className="border-none outline-none bg-transparent text-[10px] h-[50px] w-[70%]" type="text" name="" id="" />
            <button className="w-[30%] h-[58px] text-[10px] bg-black text-white cursor-pointer">Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
