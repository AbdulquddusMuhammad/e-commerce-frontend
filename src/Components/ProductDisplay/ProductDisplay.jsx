import React, { useContext } from "react";
import star from "../Assets/star_icon.png";
import starDull from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="ProductDisplay flex my-0 mx-[100px]">
      <div className="productdisplay-left flex gap-[17px] w-1/2">
        <div className="productdisplay-img-list flex flex-col justify-between [&>img]:h-[17vh]">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdispay-img">
          <img className="productdisplay-main-img w-auto h-full " src={product.image} alt="" />
        </div>
      </div>
      <div className="productdisplay-right my-0 mx-[30px] flex flex-col w-1/2">
        <h1 className="text-[#3d3d3d] text-[30px] font-extrabold">{product.name}</h1>
        <div className="productdisplay-star flex items-center mt-[13px] gap-[5px] text-[#1c1c1c] text-[16px]">
          <img src={star} alt="" />
          <img src={star} alt="" />
          <img src={star} alt="" />
          <img src={star} alt="" />
          <img src={starDull} alt="" />
          <p>(122)</p>
        </div>
        <div className="product-display-rightside-prices flex my-[20px] mx-0 gap-[30px] font-extrabold text-[24px] ">
          <div className="product-rightside-price-old text-[#818181] line-through">${product.old_price}</div>
          <div className="product-rightside-price-new text-[#ff4141]">${product.new_price}</div>
        </div>
        <div className="productdisplay-rightside-description">{product.name}</div>
        <div className="productdisply-rightside-size">
          <h1 className="mt-[1rem] text-[#656565] text-[15px] font-bold">Select Size</h1>
          <div className="productdisplay-right-size flex my-[10px] mx-0 gap-[10px]">
            <div className="text-[13px] mt-[10px] bg-[#fbfbfb] mr-[20px] font-bold px-[9px] cursor-pointer rounded-[3px]">S</div>
            <div className="text-[13px] mt-[10px] bg-[#fbfbfb] mr-[20px] font-bold px-[9px] cursor-pointer rounded-[3px]">M</div>
            <div className="text-[13px] mt-[10px] bg-[#fbfbfb] mr-[20px] font-bold px-[9px] cursor-pointer rounded-[3px]">L</div>
            <div className="text-[13px] mt-[10px] bg-[#fbfbfb] mr-[20px] font-bold px-[9px] cursor-pointer rounded-[3px]">XL</div>
            <div className="text-[13px] mt-[10px] bg-[#fbfbfb] mr-[20px] font-bold px-[9px] cursor-pointer rounded-[3px]">XXL</div>
          </div>
        </div>
        <button
          onClick={() => {
            addToCart(product.id);
          }}
          className="py-[10px] px-[40px] mt-[20px] w-[200px] text-[16px] font-bold text-white bg-[#ff4141] mb-[15px] border-none outline-none cursor-pointer">
          ADD TO CART
        </button>
        <p className="productdisplay-right-category mt-[10px]">
          <span className="font-bold">Category :</span> Women, T-Shirt, CropTop
        </p>
        <p className="productdisplay-right-tags mt-[10px]">
          <span className="font-bold">Tags :</span> Modern, Latest
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
