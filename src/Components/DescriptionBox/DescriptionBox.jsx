import React from "react";

const DescriptionBox = () => {
  return (
    <div className="DescriptionBox my-[60px] mx-[70px]">
      <div className="descriptionbox-navigator flex">
        <div className="descriptionbox-navbox flex items-center justify-center text-[13px] font-bold w-[171px] h-[70px] border-1 border-[#d0d0d0]">Description</div>
        <div className="descriptionbox-navbox  flex items-center justify-center text-[13px] font-bold w-[171px] h-[70px] border-1 border-[#d0d0d0]  faden bg-[#fbfbfb] text-[#555] ">Reviews</div>
      </div>
      <div className="descriptionbox-description flex flex-col gap-[25px] border-1 border-[#d0d0d0] p-[28px] pb-[30px]">
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis omnis dicta eius enim esse explicabo et repellendus quis? A inventore, maiores dicta nisi officia commodi labore. Est ab odio maxime nisi dignissimos, unde amet eaque natus. Accusamus maiores dicta error, voluptas quis ad alias odit culpa iusto ea, numquam natus.</p>
      </div>
    </div>
  );
};

export default DescriptionBox;
