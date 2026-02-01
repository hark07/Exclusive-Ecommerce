import React, { useState } from "react";
import { assets } from "../assets/assets";
import Products from "../components/Products";

const ProductCard = () => {
  const images = [assets.image1, assets.image2, assets.image3, assets.image4];

  const [mainImage, setMainImage] = useState(assets.mainImage);
  const [qty, setQty] = useState(1);

  const increase = () => setQty(qty + 1);
  const decrease = () => qty > 1 && setQty(qty - 1);

  return (
    <div className="mt-6 max-w-7xl mx-auto px-4">
      {/* ================= Breadcrumb ================= */}
      <div className="flex gap-2 text-sm text-gray-400">
        <span>Account</span>
        <span>/</span>
        <span>Gaming</span>
        <span>/</span>
        <span className="text-black font-medium">HAVIT HV-G92 Gamepad</span>
      </div>

      {/* ================= Main Section ================= */}
      <div className="mt-8 flex flex-col lg:flex-row gap-10">
        {/* ================= Left Images ================= */}
        <div className="flex gap-5">
          {/* Thumbnails */}
          <div className="flex lg:flex-col gap-4">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                onClick={() => setMainImage(img)}
                className="w-20 h-20 object-contain rounded-md bg-gray-100 p-2 cursor-pointer border hover:border-red-500 transition"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="bg-gray-100 p-8 rounded-md flex items-center justify-center">
            <img
              src={mainImage}
              alt="product"
              className="w-[350px] lg:w-[450px] object-contain"
            />
          </div>
        </div>

        {/* ================= Product Info ================= */}
        <div className="flex-1">
          {/* Title */}
          <h2 className="text-xl font-bold">Havic HV G-92 Gamepad</h2>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="star" className="w-4 h-4" />
              ))}
            </div>

            <span className="text-sm text-gray-500">(150 Reviews)</span>
            <span className="text-gray-400">|</span>
            <span className="text-green-500 text-sm">In Stock</span>
          </div>

          {/* Price */}
          <p className="text-2xl font-semibold mt-3">$192.00</p>

          {/* Description */}
          <p className="text-gray-600 mt-3 text-sm leading-6">
            PlayStation 5 Controller Skin High quality vinyl with air channel
            adhesive for easy bubble free install & mess free removal. Pressure
            sensitive design for smooth gaming experience.
          </p>

          <hr className="my-5" />

          {/* ================= Colors ================= */}
          <div className="flex items-center gap-3">
            <span className="font-medium">Colors:</span>
            <span className="w-6 h-6 rounded-full bg-gray-500 border-2 cursor-pointer" />
            <span className="w-6 h-6 rounded-full bg-red-500 cursor-pointer" />
          </div>

          {/* ================= Sizes ================= */}
          <div className="flex items-center gap-3 mt-4">
            <span className="font-medium">Size:</span>
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                className="px-3 py-1 border rounded-md text-xs font-medium hover:bg-red-500 hover:text-white transition"
              >
                {size}
              </button>
            ))}
          </div>

          {/* ================= Quantity + Buttons ================= */}
          <div className="flex items-center gap-4 mt-6">
            {/* Counter */}
            <div className="flex items-center border rounded-md overflow-hidden">
              <button
                onClick={decrease}
                className="px-4 text-xl border-r hover:bg-gray-100"
              >
                −
              </button>

              <span className="px-5 font-medium">{qty}</span>

              <button
                onClick={increase}
                className="px-4 text-xl border-l hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Buy Button */}
            <button className="px-8 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">
              Buy Now
            </button>

            {/* Wishlist */}
            <img
              src={assets.wishlist}
              alt="wishlist"
              className="w-9 border rounded-md p-2 cursor-pointer hover:bg-gray-100"
            />
          </div>

          {/* ================= Delivery Info ================= */}
          <div className="mt-10 border rounded-md p-5 flex flex-col gap-6">
            <div className="flex gap-4 items-center">
              <img src={assets.delivery} alt="" className="w-10" />
              <div>
                <p className="font-semibold text-sm">Free Delivery</p>
                <p className="text-xs underline text-gray-500">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <img src={assets.returnIcon} alt="" className="w-10" />
              <div>
                <p className="font-semibold text-sm">Return Delivery</p>
                <p className="text-xs underline text-gray-500">
                  Free 30 Days Delivery Returns. Details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12 px-4">
        {/* Heading */}
        <div className="flex items-center gap-2">
          <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
          <p className="text-red-600 font-medium">Related Products</p>
        </div>
        <div className="mt-5 flex flex-col gap-5">
          <Products />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
