import React from "react";
import footerLogo from "../Assets/logo_big.png";
import instagramIcn from "../Assets/instagram_icon.png";
import pinterestIcn from "../Assets/pintester_icon.png";
import WhatsApptIcn from "../Assets/whatsapp_icon.png";

const Footer = () => {
  return (
    <div className="_footer_ grid md:flex flex-row md:flex-col justify-center items-center gap-[50px] mt-[100px]">
      <div className="footer_logo flex items-center gap-[20px]">
        <img src={footerLogo} alt="" />
        <p className="text-[#383838] text-[46px] font-bold">SHOPPER</p>
      </div>
      <ul className="footer_links flex flex-col md:flex-row list-none gap-[50px] text-[#252525] text-[20px] [&>li]:cursor-pointer">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contacts</li>
      </ul>
      <div className="footer-social-icon flex gap-[20px]">
        <div className="footer-icons-container p-[10px] pb-[6px] bg-[#fbfbfb] border-1 border-[#ebebeb]">
          <img src={instagramIcn} alt="" />
        </div>
        <div className="footer-icons-container p-[10px] pb-[6px] bg-[#fbfbfb] border-1 border-[#ebebeb]">
          <img src={pinterestIcn} alt="" />
        </div>
        <div className="footer-icons-container p-[10px] pb-[6px] bg-[#fbfbfb] border-1 border-[#ebebeb]">
          <img src={WhatsApptIcn} alt="" />
        </div>
      </div>
      <div className="footer-copyright flex flex-col items-center gap-[30px] w-full mb-[30px] text-[#1a1a1a] text-[20px]">
        <hr className="w-[80%] border-none rounded-[10px] h-[3px] bg-[#c7c7c7]" />
        <p>Copyright @ 2025 - Allrights reserved</p>
      </div>
    </div>
  );
};

export default Footer;
