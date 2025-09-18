import React, { useContext, useState } from "react";
import logo from "../Assets/logo.png";
import cartIcon from "../Assets/cart_icon.png";
import { Link } from "react-router-dom";
import "../../index.css";
import { ShopContext } from "../../Context/ShopContext";

const NavBar = () => {
  const [menu, setMenu] = useState("shop");

  const { getttlcrtitms } = useContext(ShopContext);

  return (
    <div className="_nav_bar_ flex justify-around p-[16px] [box-shaddow:0_1px_3px_-2px_black]">
      <Link to={"/"}>
        <div className="_nav_logo_ flex items-center gap-[10px]">
          <img src={logo} alt="" />
          <p className="text-[#171717] text-[3vw] font-[600]">SHOP KEEPER</p>
        </div>
      </Link>
      <ul className="_nav_menu_ flex items-center list-none text-[#626262] text-[1.2vw] font-[500] gap-[13px] [&>li]:flex [&>li]:flex-col [&>li]:items-center [&>li]:justify-center [&>li]:gap-[3px] [&>li]:cursor-pointer ">
        {/* prettier-ignore */}
        <li onClick={() => { setMenu("shop") }}><Link to="/">Shop</Link> {menu === "shop" ? <hr className="border-none w-[80%] h-[3px] rounded-[10px] bg-[#FF4141]" /> : ""}</li>
        {/* prettier-ignore */}
        <li onClick={() => { setMenu("mens") }}><Link to="/mens">Men</Link> {menu === "mens" ? <hr className="border-none w-[80%] h-[3px] rounded-[10px] bg-[#FF4141]" /> : ""}</li>
        {/* prettier-ignore */}
        <li onClick={() => { setMenu("womens") }}><Link to="/womens">Women</Link> {menu === "womens" ? <hr className="border-none w-[80%] h-[3px] rounded-[10px] bg-[#FF4141]" /> : ""}</li>
        {/* prettier-ignore */}
        <li onClick={() => { setMenu("kids") }}><Link to="/kids">Kids</Link> {menu === "kids" ? <hr className="border-none w-[80%] h-[3px] rounded-[10px] bg-[#FF4141]" /> : ""}</li>
      </ul>

      <div className="_nav_login_cart_ flex items-center gap-[45px]">
        <Link to="/login">
          <button className="w-[9vw] h-[3vw] outline-none border-1 border-[#7a7a7a] rounded-[75px] text-[#515151] text-[1.3vw] font-[500] bg-white cursor-pointer active:bg-[#f3f3f3]">Login</button>
        </Link>
        <Link to="/cart">
          <img src={cartIcon} alt="" className="w-[2vw] h-[2vw]" />
        </Link>
        <div className="_nav_cart_count_ flex justify-center items-center mt-[-35px] ml-[-55px] rounded-[11px] bg-red-500 text-white w-[1.5vw] h-[1.5vw] text-[1vw]">{getttlcrtitms()}</div>
      </div>
    </div>
  );
};

export default NavBar;
