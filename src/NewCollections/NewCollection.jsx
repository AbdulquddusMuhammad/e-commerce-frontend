import React from "react";
import new_collection from "../Components/Assets/new_collections";
import Items from "../Components/Items/Items";

const NewCollection = () => {
  return (
    <div className="new-collection flex flex-col items-center gap-[10px] h-auto mb-[100px]">
      <h1 className="text-[#171717] text-[24px] md:text-[50px] font-bold">NEW COLLECTIONS</h1>
      <hr className="" />
      <div className="collection mt-[50px] gap-[30px] grid grid-cols-2 md:grid-cols-4 w-[90vw]">
        {new_collection.map((item, i) => {
          return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />;
        })}
      </div>
    </div>
  );
};

export default NewCollection;
