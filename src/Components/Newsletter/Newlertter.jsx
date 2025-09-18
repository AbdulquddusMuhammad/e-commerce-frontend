import React from "react";

const Newlertter = () => {
  return (
    <div className="newletter w-[65%] h=[40vh] flex flex-col items-center justify-center m-auto py-0 px-[140px] bg-[#fde1ff_0%,#e1ffea22_60%] gap-[30px]">
      <h1 className="text-[#454545] text-[55px] font-bold">Get Exclusive Offer On Your Email</h1>
      <p className="text-[#454545] font-[20px]">Subscribe to our Newsletter and stay updated</p>
      <div className="flex items-center justidy-between bg-white w-[720px] h-[70px] rounded-[80px] border-1 border-[#e3e3e3]">
        <input className="w-[500px] ml-[30px] border-none outline-none text-[#615151] font-poppins text-[16px] " type="email" name="" placeholder="Your Email Id" id="" />
        <button className="w-[210px] h-[70px] rounded-[80px] bg-black text-white text-[16px] cursor-pointer">Subscribe</button>
      </div>
    </div>
  );
};

export default Newlertter;
