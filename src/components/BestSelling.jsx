import React from "react";
import Products from "./Products";

const BestSelling = () => {
  return (
    <div className="mt-10 px-4">
      <div className="flex items-center gap-2">
        <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
        <p className="text-red-600 font-medium">This Month </p>
      </div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Best Selling Products</h1>

        {/* View All */}
        <button className="bg-red-700 text-sm text-white px-8 py-3 rounded-sm">
          View All
        </button>
      </div>
      <div className="mt-10">
        <Products />
      </div>
    </div>
  );
};

export default BestSelling;
