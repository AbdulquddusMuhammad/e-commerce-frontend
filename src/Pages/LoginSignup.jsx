import React from "react";

const LoginSignup = () => {
  return (
    <div className="loginSignUp w-full h-full bg-[#fce3fe] p-[100px] ">
      <div className="loginsignup-container w-[500px] h-[600px] bg-white m-auto py-[40px] px-[60px] shadow-[0px_0px_11px_rgba(0,0,0,0.1)]">
        <h1 className="my-[20px] mx-0">Sign Up</h1>
        <div className="loginsignup-fields flex flex-col gap-[29px] mt-[30px] [&>input]:h-[40px] [&>input]:w-full [&>input]:pl-[20px] [&>input]:border-1 [&>input]:border-[#c9c9c9] [&>input]:outline-none [&>input]:text-[18px]">
          {/* <input type="text" placeholder="Your Name" /> */}
          <input type="text" name="name" id="name" placeholder="Your Name" />
          <input type="email" placeholder="Your Email Address" />
          <input type="password" placeholder="Your Password" />
        </div>
        <button className="w-full h-[40px] text-white bg-[#ff4141] mt-[30px] border-none text-[18px] cursor-pointer">Continue</button>
        <p className="loginSignUp-login mt-[20px] text-[#5c5c5c] text-[18px] font-medium">
          Already Have An Account <span className="font-bold text-[#ff4141]">log in here</span>
        </p>
        <div className="loginSignup-agree flex items-center mt-[25px] gap-[20px] text-[#5c5c5c] text-[12px] font-normal">
          <input type="checkbox" name="" id="" />
          <p>By continuing I agree to the terms of privacy policy</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
