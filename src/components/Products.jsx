import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <section className="flex gap-5">
      <div className="w-[220px] relative">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <Link to="/product/id">
              <img
                src={assets.gamingRemote}
                alt="Remote"
                className="w-[140px] object-contain"
              />
            </Link>
          </div>

          {/* Info */}
          <p className="text-sm font-medium">HAVIT HV-G92 Gamepad</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$120</span>
            <span className="text-gray-500 text-sm line-through">$160</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(88)</span>
          </div>
        </div>

        {/* Icons */}
        <div className="absolute top-2 right-3 flex flex-col gap-2">
          <div className="p-2 rounded-full bg-white hover:bg-red-600 transition-colors duration-300 cursor-pointer group">
            <img
              src={assets.wishlist}
              alt="Heart"
              className="w-5 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </div>
          <div className="p-2 rounded-full bg-white hover:bg-red-600 transition-colors duration-300 cursor-pointer group">
            <img
              src={assets.eye}
              alt="View"
              className="w-5 transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </div>
        </div>
      </div>

      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.keyboard}
              alt="Keyboard"
              className="w-[140px] object-contain"
            />
          </div>
          {/* Info */}
          <p className="text-sm font-medium">AK-900 Wired Keyboard</p>
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$960</span>
            <span className="text-gray-500 text-sm line-through">$1160</span>
          </div>
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(4)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
              <img src={assets.starEmpty} alt="Star" className="w-3 h-3" />
            </div>
            <span className="text-sm text-gray-500">(75)</span>
          </div>
        </div>
      </div>

      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.monitor}
              alt="Monitor"
              className="w-[140px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">IPS LCD Gaming Monitor</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$370</span>
            <span className="text-gray-500 text-sm line-through">$400</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(99)</span>
          </div>
        </div>
      </div>
      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.chair}
              alt="Chair"
              className="w-[100px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">S-Series Comfort Chair</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$375</span>
            <span className="text-gray-500 text-sm line-through">$400</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(88)</span>
          </div>
        </div>
      </div>

      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.gamepad}
              alt="GP11 Shooter USB Gamepad"
              className="w-[140px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">GP11 Shooter USB Gamepad</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$490</span>
            <span className="text-gray-500 text-sm line-through">$559</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(88)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
