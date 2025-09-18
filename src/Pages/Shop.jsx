import React from "react";
import Hero from "../Components/Hero/Hero";
import Popular from "../Components/Popular/Popular";
import Offers from "../Components/Offers/Offers";
import NewCollection from "../NewCollections/NewCollection";
import Newlertter from "../Components/Newsletter/Newlertter";

const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Offers />
      <NewCollection />
      <Newlertter />
    </div>
  );
};

export default Shop;
