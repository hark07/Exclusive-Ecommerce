import React from "react";
import { assets } from "../assets/assets";

const DummyProducts = () => {
  return (
    <section className="flex gap-5">
      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.kidsCar}
              alt="kidsCar"
              className="w-[140px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">Kids Electric Car</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$960</span>
            <span className="text-gray-500 text-sm line-through">$1260</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={assets.star} alt="Star" className="w-3 h-3" />
              ))}
            </div>
            <span className="text-sm text-gray-500">(79)</span>
          </div>
        </div>
      </div>
      <div className="w-[220px]">
        <div className="flex flex-col gap-2">
          {/* Image Box */}
          <div className="w-full h-[200px] bg-gray-100 flex items-center justify-center rounded-md">
            <img
              src={assets.canonCamera}
              alt="canonCamera"
              className="w-[140px] object-contain"
            />
          </div>
          {/* Info */}
          <p className="text-sm font-medium">CANON EOS DSLR Camera</p>
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$360</span>
            <span className="text-gray-500 text-sm line-through">$489</span>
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
              src={assets.asusLaptop}
              alt="asusLaptop"
              className="w-[140px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">ASUS FHD Gaming Laptop</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$900</span>
            <span className="text-gray-500 text-sm line-through">$1999</span>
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
              src={assets.curologyProduct}
              alt="curologyProduct"
              className="w-[100px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">Curology Product Set </p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$500</span>
            <span className="text-gray-500 text-sm line-through">$599</span>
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
              src={assets.jacket}
              alt="jacket"
              className="w-[140px] object-contain"
            />
          </div>

          {/* Info */}
          <p className="text-sm font-medium">Quilted Satin Jacket</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-semibold text-sm">$660</span>
            <span className="text-gray-500 text-sm line-through">$799</span>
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

export default DummyProducts;
