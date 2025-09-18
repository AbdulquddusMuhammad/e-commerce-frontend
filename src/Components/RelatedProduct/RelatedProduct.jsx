import React from "react";
import data_product from "../Assets/data";
import Items from "../Items/Items";

const RelatedProduct = () => {
  return (
    <div className="RelatedProduct flex flex-col items-center gap-[10px] h-[90vh] ">
      <h1 className="text-[#171717] text-[50px] font-bold">Related Product</h1>
      <hr className="w-[200px] h-[6px] rounded-[10px] bg-[#252525] " />
      <div className="relatedProductItem mt-[50px] flex gap-[30px] ">
        {data_product.map((item, i) => {
          return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />;
        })}
      </div>
    </div>
  );
};

export default RelatedProduct;
