import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropDown from "../Components/Assets/dropdown_icon.png";
import Items from "../Components/Items/Items";

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  return (
    <div className="shop-category">
      <img className="shopcategory-banner block m-[30px] w-[82%]" src={props.banner} alt="" />
      <div className="shopcategory-indexSort flex my-0 mx-[170px] justify-between items-center ">
        <p>
          <span className="font-bold">1-12</span> out of 36 products
        </p>
        <div className="shopcateory-indexSort py-[10px] px-[20px] border-1 border-[#888]">
          Sort by <img src={dropDown} alt="" />
        </div>
      </div>
      <div className="shop-category-product my-[20px] mx-[20px] grid grid-cols-4 gap-[30px]">
        {all_product.map((item, i) => {
          if (props.category === item.category) {
            return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />;
          } else {
            // return alert("no mathc");
            return null;
          }
        })}
      </div>
      <div className="shopcategory-loadmore flex justify-center items-center my-[100px] mx-auto w-[233px] h-[69px] rounded-[75px] bg-[#ededed] text-[#787878] text-[18px] font-medium">Explore More</div>
    </div>
  );
};

export default ShopCategory;
