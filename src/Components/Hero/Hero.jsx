import React from "react";
import handIcon from "../Assets//hand_icon.png";
import arrow_icon from "../Assets/arrow.png";
import hero_image from "../Assets/hero_image.png";

const Hero = () => {
  return (
    <div className="_hero_ h-screen bg-[linear-gradient(180deg,#fde1ff,#e1ffea22_60%)] flex ">
      <div className="_heroLeft_ flex-1 flex flex-col justify-center pl-[180px] gap-[20px] lead-[1.1] ">
        <h2 className="text-[#090909] text-[26px] font-bold">NEW ARRIVALS ONLY</h2>
        <div className="">
          <div className="_heroHandIcon_ flex items-center gap-[20px]">
            <p className="text-[4vw] text-[#171717] font-medium">New</p>
            <img src={handIcon} className="w-[105px]" alt="" />
          </div>
          <p className="text-[4vw] text-[#171717] font-medium">collection</p>
          <p className="text-[4vw] text-[#171717] font-medium">for everyone</p>
        </div>
        <div className="_hero-latest-btn_ flex justify-center items-center gap-[15px] w-[310px] h-[70px] rounded-[75px] mt-[30px]  bg-[#ff4141] text-white text-[22px] font-normal">
          <div className="">latest Collection</div>
          <img src={arrow_icon} alt="" />
        </div>
      </div>
      <div className="_heroRight_ flex-1 flex items-center justify-center">
        <img src={hero_image} className="w-[80%]" alt="" />
      </div>
    </div>
  );
};

export default Hero;
