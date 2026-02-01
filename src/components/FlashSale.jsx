import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Products from "./Products";

const FlashSale = () => {
  const [time, setTime] = useState({
    days: "03",
    hours: "23",
    minutes: "19",
    seconds: "56",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      let { days, hours, minutes, seconds } = time;

      seconds = Number(seconds) - 1;

      if (seconds < 0) {
        seconds = 59;
        minutes--;
      }
      if (minutes < 0) {
        minutes = 59;
        hours--;
      }
      if (hours < 0) {
        hours = 23;
        days--;
      }

      setTime({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  return (
    <section className="mt-12 px-4">
      {/* Heading */}
      <div className="flex items-center gap-2">
        <span className="bg-red-600 w-[10px] h-[25px] rounded-sm"></span>
        <p className="text-red-600 font-medium">Today's</p>
      </div>

      {/* Title & Timer */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Flash Sales</h1>

        <div className="flex gap-150">
          {/* Timer */}
          <div className="flex items-center gap-4">
            {Object.entries(time).map(([label, value], index) => (
              <div key={label} className="flex items-center gap-2">
                <div className="text-start">
                  <p className="text-xs text-black capitalize">{label}</p>
                  <p className="text-lg font-semibold">{value}</p>
                </div>
                {index !== 3 && (
                  <span className="text-xl text-red-400 font-bold">:</span>
                )}
              </div>
            ))}
          </div>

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
      </div>

      <div className="mt-5">
        <Products />
      </div>

      <div className="flex justify-center mt-10">
        <button className="px-6 py-3 bg-red-700 text-white text-md rounded-md">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default FlashSale;
