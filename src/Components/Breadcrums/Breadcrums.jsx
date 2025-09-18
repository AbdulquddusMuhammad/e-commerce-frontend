import React from "react";
import arrow_icom from "../Assets/breadcrum_arrow.png";

const Breadcrums = (props) => {
  const { product } = props;
  return (
    <div className="Breadcrums flex items-center gap-[8px] font-bold text-[16px] my-[20px] mx-[30px] text-[#5e5e5e] [text-transform:capitalize]">
      HOME <img src={arrow_icom} alt="" /> SHOP <img src={arrow_icom} alt="" /> {product.category} <img src={arrow_icom} alt="" /> {product.name}
    </div>
  );
};

export default Breadcrums;
