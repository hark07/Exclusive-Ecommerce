import React from "react";
import Products from "./Products";
import DummyProducts from "./DummyProducts";

const OurProduct = () => {
  return (
    <section className="mt-12 px-4">
      {/* Heading */}
      <div className="flex items-center gap-2">
        <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
        <p className="text-red-600 font-medium">Our Products</p>
      </div>

      {/* Title & Timer */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Explore Our Products</h1>
      </div>
      <div className="mt-5 flex flex-col gap-5">
        <Products />
        <DummyProducts />
      </div>

      <div className="flex justify-center mt-10">
        <button className="px-6 py-3 bg-red-700 text-white text-sm rounded-sm">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default OurProduct;
