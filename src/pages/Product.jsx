import React from "react";
import DummyProducts from "../components/DummyProducts";
import Products from "../components/Products";

const Product = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-10">
      <DummyProducts />
      <Products />
      <DummyProducts />
      <Products />
    </main>
  );
};

export default Product;
