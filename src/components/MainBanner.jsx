import React from "react";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <section className="w-full relative py-6 pl-5">
      <div className="min-h-[60vh] max-w-full mx-auto flex items-center justify-center bg-black p-5 rounded-md">
        {/* Left content */}
        <div className="max-w-lg text-center md:text-left">
          <div className="flex items-center gap-3">
            <img src={assets.apple} alt="apple_logo" className="w-5" />
            <span className="text-gray-300 text-sm leading-10">
              Iphone 14 Series
            </span>
          </div>
          <h1 className="text-5xl font-normal text-white mb-4 leading-14">
            Up to 10%
            <br />
            off Voucher
          </h1>

          <div className="flex items-center gap-2 leading-1">
            <button className="text-white py-3 border-b border-gray-300">
              Shop Now
            </button>
            <img src={assets.arrow} alt="arrow" className="w-4 h-3 text-sm" />
          </div>
        </div>

        {/* Right image/banner */}

        <img
          src={assets.hero}
          alt="Banner"
          className="rounded-lg shadow-lg max-w-full h-auto"
        />
      </div>
    </section>
  );
};

export default MainBanner;
