import React from "react";
import DummyProducts from "../components/DummyProducts";

const WishList = () => {
  return (
    <div className="max-w-6xl mx-auto mt-10">
      <div className="">
        <div className="flex justify-between">
          <p className="text-sm font-normal text-gray-700">WishList(4)</p>
          <button className="px-6 py-2 text-sm font-medium border border-gray-400 rounded-md">
            Move All To Bag
          </button>
        </div>
        <div className="my-5">
          <DummyProducts />
        </div>
      </div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
          <p className="text-red-600 font-medium">Just For You</p>
        </div>
        <button className="px-6 py-2 text-sm font-medium border border-gray-400 rounded-md">
          See All
        </button>
      </div>
      <div className="mt-5">
        <DummyProducts />
      </div>
    </div>
  );
};

export default WishList;
