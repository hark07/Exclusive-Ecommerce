import React from "react";
import { assets } from "../assets/assets";

const Features = () => {
  return (
    <div className="mt-20 flex items-center justify-center gap-16">
      {/* Feature 1 */}
      <div className="flex flex-col items-center text-center max-w-xs">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-4">
          <img src={assets.delivery} alt="Delivery" className="w-10" />
        </div>
        <p className="font-semibold uppercase text-lg mb-1">
          Free and Fast Delivery
        </p>
        <p className="text-gray-600 text-sm">
          Free delivery for all orders over $140
        </p>
      </div>

      {/* Feature 2 */}
      <div className="flex flex-col items-center text-center max-w-xs">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-4">
          <img src={assets.headphone} alt="Headphone" className="w-10" />
        </div>
        <p className="font-semibold uppercase text-lg mb-1">
          24/7 Customer Service
        </p>
        <p className="text-gray-600 text-sm">Friendly 24/7 customer support</p>
      </div>

      {/* Feature 3 */}
      <div className="flex flex-col items-center text-center max-w-xs">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-4">
          <img src={assets.services} alt="Services" className="w-10" />
        </div>
        <p className="font-semibold uppercase text-lg mb-1">
          Money Back Guarantee
        </p>
        <p className="text-gray-600 text-sm">We return money within 30 days</p>
      </div>
    </div>
  );
};

export default Features;
