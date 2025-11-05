import React from "react";
import exclusive_image from "../Assets/exclusive_image.png";

const Offers = () => {
  return (
    <div className="_offers_ w-[96vw] md:w-[80vw] h-[40vh] md:h-[60vh] grid grid-cols-2 md:flex md:m-auto py-0 px-[6vw] mt-[10rem] mb-[150px] bg-[linear-gradient(180deg,#fde1ff_0%,#e1ffea22_60%)] justify-self-center">
      <div className="_offers-left_ flex-1 flex flex-col justify-center">
        <h1 className="text-[#171717] text-[3vw] font-bold">Exclusive</h1>
        <h1 className="text-[#171717] text-[3vw] font-bold">Offers For You</h1>
        <p className="text-[#171717] text-[1.5vw] font-bold">ONLY ON BEST SELLERS PRODUCTS</p>
        <button className="w-[120px] md:w-[282px] h-[70px]rounded-[35px] bg-[#ff4141] border-none text-white text-[22px] font-medium mt-[30px] cursor-pointer rounded-[35px] ">Check Now</button>
      </div>
      <div className="_offers-right_ flex-1 flex items-center justify-end pt-[50px] ">
        <img src={exclusive_image} className="h-auto md:h-full" alt="" />
      </div>
    </div>
  );
};

export default Offers;
