import React from "react";
import { assets } from "../assets/assets";

const NewArival = () => {
  return (
    <section className="mt-12 px-4 lg:px-10">
      {/* Heading */}
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
        <p className="text-red-600 font-medium">Featured</p>
      </div>

      <h1 className="text-2xl font-semibold mb-8">New Arrival</h1>

      {/* ===== GRID LAYOUT ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* ================= LEFT BIG CARD ================= */}
        <div className="relative bg-black text-white rounded-lg overflow-hidden lg:col-span-2 lg:row-span-2">
          <img
            src={assets.PlayStation}
            alt="PlayStation"
            className="w-full h-full object-cover"
          />

          {/* overlay */}
          <div className="absolute bottom-6 left-6">
            <h3 className="text-xl font-semibold">PlayStation 5</h3>
            <p className="text-sm mt-2 text-gray-300">
              Black and White version of the PS 5
              <br />
              coming out on sale.
            </p>
            <button className="underline mt-3">Shop Now</button>
          </div>
        </div>

        {/* ================= TOP RIGHT ================= */}
        <div className="rounded-lg lg:col-span-2 flex items-center justify-between p-10 bg-black">
          {/* LEFT TEXT */}
          <div className="max-w-[55%] text-white">
            <h3 className="text-xl font-semibold">Women’s Collections</h3>
            <p className="text-sm mt-2 text-gray-300">
              Featured woman collections that
              <br />
              give you another vibe.
            </p>
            <button className="underline mt-4">Shop Now</button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-[45%] bg-black overflow-hidden">
            <img
              src={assets.WomenBlack}
              alt="Women"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* ================= BOTTOM RIGHT TWO CARDS ================= */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Speaker */}
          <div className="relative bg-black text-white rounded-lg overflow-hidden p-10">
            <img
              src={assets.Speaker}
              alt="Speaker"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-4 left-4">
              <h4 className="font-semibold">Speakers</h4>
              <p className="text-sm text-gray-300">Amazon wireless speakers</p>
              <button className="underline mt-2">Shop Now</button>
            </div>
          </div>

          {/* Perfume */}
          <div className="relative bg-black text-white rounded-lg overflow-hidden p-10">
            <img
              src={assets.Perfume}
              alt="Perfume"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-4 left-4">
              <h4 className="font-semibold">Perfume</h4>
              <p className="text-sm text-gray-300">GUCCI INTENSE OUD EDP</p>
              <button className="underline mt-2">Shop Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArival;
