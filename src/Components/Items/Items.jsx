import React from "react";
import { Link } from "react-router-dom";

const items = (props) => {
  return (
    <div className="_item_ w-[45vw] md:w-[20vw] hover:scale-[1.05] duration-500">
      <Link to={`/product/${props.id}`}>
        <img onClick={scrollTo(0, 0)} src={props.image} className="rounded-[1rem]" alt="" />
      </Link>
      <p className="my-[6px] mx-[0px]">{props.name}</p>
      <div className="_item-prices_ flex gap-[20px]">
        <div className="_item-price-new_ text-[#374151] text-[18px] font-bold">$ {props.new_price}</div>
        <div className="_item-price-old_ text-[#8c8c8c] text-[18px] font-medium line-through">$ {props.old_price}</div>
      </div>
    </div>
  );
};

export default items;
