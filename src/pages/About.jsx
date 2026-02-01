import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="mt-5 max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex gap-2">
        <span className="text-sm text-gray-400">Home</span>
        <span className="text-sm text-gray-400">/</span>
        <span className="text-sm text-black">About</span>
      </div>

      {/* ================= Story Section ================= */}
      <div className="flex items-center justify-center gap-10 mt-6">
        {/* Info */}
        <div className="max-w-[500px]">
          <h2 className="text-2xl font-semibold text-black">Our Story</h2>

          <p className="text-sm text-gray-800 mt-5">
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            makterplace with an active presense in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 millioons customers
            across the region.
          </p>

          <p className="text-sm text-gray-800 mt-5">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>

        {/* Side Image */}
        <div className="w-full">
          <img
            src={assets.sideImage}
            alt="SideImage"
            className="w-full object-contain"
          />
        </div>
      </div>

      {/* ================= Boxes ================= */}
      <div className="mt-10 cursor-pointer">
        <div className="flex items-center gap-5 justify-center flex-wrap">
          {/* Box 1 */}
          <div className="group w-[210px] h-[180px] flex flex-col gap-2 items-center justify-center border rounded-md p-5 transition-all duration-300 hover:bg-red-500 hover:text-white">
            <img
              src={assets.shop}
              alt="Shop"
              className="w-[50px] object-contain brightness-0 group-hover:invert"
            />

            <p className="font-bold">10.5k</p>
            <p className="text-xs">Sallers active out site</p>
          </div>

          {/* Box 2 */}
          <div className="group w-[210px] h-[180px] flex flex-col gap-2 items-center justify-center border rounded-md p-5 transition-all duration-300 hover:bg-red-500 hover:text-white">
            <img
              src={assets.dollor}
              alt="Doller"
              className="w-[50px] object-contain brightness-0 group-hover:invert"
            />

            <p className="font-bold">33k</p>
            <p className="text-xs">Mopnthly Produduct Sale</p>
          </div>

          {/* Box 3 */}
          <div className="group w-[210px] h-[180px] flex flex-col gap-2 items-center justify-center border rounded-md p-5 transition-all duration-300 hover:bg-red-500 hover:text-white">
            <img
              src={assets.shopBag}
              alt="ShopBag"
              className="w-[50px] object-contain brightness-0 group-hover:invert"
            />

            <p className="font-bold">45.5k</p>
            <p className="text-xs">Customer active in our site</p>
          </div>

          {/* Box 4 */}
          <div className="group w-[210px] h-[180px] flex flex-col gap-2 items-center justify-center border rounded-md p-5 transition-all duration-300 hover:bg-red-500 hover:text-white">
            <img
              src={assets.currency}
              alt="Currency"
              className="w-[50px] object-contain brightness-0 group-hover:invert"
            />

            <p className="font-bold">25k</p>
            <p className="text-xs">Anual gross sale in our site</p>
          </div>

          {/* Box 5 */}
          <div className="group w-[210px] h-[180px] flex flex-col gap-2 items-center justify-center border rounded-md p-5 transition-all duration-300 hover:bg-red-500 hover:text-white">
            <img
              src={assets.person}
              alt="Person"
              className="w-[50px] object-contain brightness-0 group-hover:invert"
            />

            <p className="font-bold">30.50k</p>
            <p className="text-xs">Total users</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
