import React from "react";

const Newlertter = () => {
  return (
    <div className="newletter md:w-[65%] w-[90%] h=[40vh] flex flex-col items-center justify-center m-auto py-0 px-[140px] bg-[#fde1ff_0%,#e1ffea22_60%] gap-[30px]">
      <div className="flex justify-between w-[96vw] gap-[10vw]">
        <h1 className="text-[#454545] md:text-[55px] text-[20px] font-bold">Get Exclusive Offer On Your Email</h1>
        <p className="text-[#454545] font-[20px]">Subscribe to our Newsletter and stay updated</p>
      </div>
      <div className="flex items-center justidy-between bg-white w-[90vw] mt-2 md:w-[720px] h-[70px] rounded-[80px] border-1 border-[#e3e3e3]">
        <input className="w-[500px] ml-[30px] border-none outline-none text-[#615151] font-poppins text-[16px] " type="email" name="" placeholder="Your Email Id" id="" />
        <button className="w-[210px] md:w-[210px] h-[70px] rounded-[80px] bg-black text-white text-[16px] cursor-pointer">Subscribe</button>
      </div>
    </div>
  );
};

export default Newlertter;
