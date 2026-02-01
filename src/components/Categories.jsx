import React from "react";
import { assets } from "../assets/assets";

const Categories = () => {
  return (
    <div className="mt-10 px-4">
      <div className="flex items-center gap-2">
        <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
        <p className="text-red-600 font-medium">Categories</p>
      </div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Browse By Category</h1>

        {/* Arrows */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full bg-gray-100 ">
            <img src={assets.leftArrow} alt="Left" className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-full bg-gray-100">
            <img src={assets.rightArrow} alt="Right" className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="mt-4 flex gap-6">
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.cellPhone}
              alt="CellPhone"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              Phones
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.computer}
              alt="Computers"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              Computers
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.smartwatch}
              alt="smartwatch"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              Smart Watch
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.camera}
              alt="camera"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              Cameras
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.headphone}
              alt="headphone"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              HeadPhones
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center">
          <div
            className="w-[175px] border border-gray-300 rounded-md p-6 flex flex-col items-center text-center group cursor-pointer
    hover:bg-red-600 transition-colors duration-300"
          >
            <img
              src={assets.gaming}
              alt="gaming"
              className="w-[50px] object-contain mb-2 group-hover:brightness-0 group-hover:invert transition-all duration-300"
            />
            <p className="text-sm text-gray-800 group-hover:text-white transition-colors duration-300">
              Ganing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
