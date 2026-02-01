import React from "react";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <section className="mt-15 p-8  bg-black rounded-lg">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Info */}
        <div className="text-white space-y-6">
          <p className="text-green-400 text-sm">Categories</p>

          <h1 className="text-3xl lg:text-5xl font-semibold leading-tight">
            Enhance Your <br />
            Music <br />
            Experience
          </h1>

          {/* Timer */}
          <div className="flex gap-4">
            {["Hours", "Days", "Minutes", "Seconds"].map((label, i) => (
              <div
                key={i}
                className="w-16 h-16 bg-white text-black rounded-full flex flex-col items-center justify-center"
              >
                <p className="font-semibold text-sm">23</p>
                <p className="text-[10px]">{label}</p>
              </div>
            ))}
          </div>

          {/* Button */}
          <button className="bg-green-500 hover:bg-green-600 px-12 py-4 rounded-md text-sm font-normal transition">
            Buy Now
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-[600px]">
          <img
            src={assets.bannerHero}
            alt="Banner"
            className="w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
