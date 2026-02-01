import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-20 bg-black text-white p-8">
      <div className="flex flex-wrap gap-15 justify-center">
        {/* Exclusive */}
        <div className="flex flex-col gap-3 max-w-xs">
          <h4 className="text-xl font-semibold">Exclusive</h4>
          <p className="text-xs text-gray-300">Subscribe</p>
          <p className="text-xs text-gray-300">Get 10% off your first order</p>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter your email"
              className="p-2 text-xs border border-gray-300 rounded-sm placeholder:text-gray-300 w-full"
            />
            <img
              src={assets.sendIcon}
              alt="Send Icon"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 cursor-pointer"
            />
          </div>
        </div>

        {/* Support */}
        <div className="flex flex-col gap-3 max-w-xs">
          <h4 className="text-xl font-semibold">Support</h4>
          <p className="text-xs text-gray-300">
            BhimDatt-18, Kanchanpur, Nepal
          </p>
          <p className="text-xs text-gray-300">harkdhami@gmail.com</p>
          <p className="text-xs text-gray-300">+977 9862460586</p>
        </div>

        {/* Account */}
        <div className="flex flex-col gap-3 max-w-xs">
          <h4 className="text-xl font-semibold">Account</h4>
          <p className="text-xs text-gray-300">My Account</p>
          <p className="text-xs text-gray-300">Login / Register</p>
          <p className="text-xs text-gray-300">Cart</p>
          <p className="text-xs text-gray-300">WishList</p>
          <p className="text-xs text-gray-300">Shop</p>
        </div>

        {/* Quick Link */}
        <div className="flex flex-col gap-3 max-w-xs">
          <h4 className="text-xl font-semibold">Quick Link</h4>
          <p className="text-xs text-gray-300">Privacy Policy</p>
          <p className="text-xs text-gray-300">Terms of Use</p>
          <p className="text-xs text-gray-300">FAQ</p>
          <p className="text-xs text-gray-300">Contact</p>
        </div>

        {/* Download App */}
        <div className="flex flex-col gap-4 max-w-xs">
          <h4 className="text-xl font-semibold">Download App</h4>
          <p className="text-xs text-gray-300">
            Save $3 with App New User Only
          </p>
          <div className="flex gap-4 items-center">
            <img src={assets.QrCode} alt="QR Code" className="w-20 h-20" />
            <div className="flex flex-col gap-2">
              <img src={assets.GooglePay} alt="Google Pay" className="w-32" />
              <img src={assets.Iphone} alt="Download iOS" className="w-32" />
            </div>
          </div>

          <div className="flex gap-6 mt-4">
            <img src={assets.Facebook} alt="Facebook" className="w-6" />
            <img src={assets.Twiter} alt="Twitter" className="w-6" />
            <img src={assets.Instagram} alt="Instagram" className="w-6" />
            <img src={assets.LinkdIn} alt="LinkedIn" className="w-6" />
          </div>
        </div>
      </div>

      <hr className="my-8 border-gray-700" />

      <div className="flex items-center justify-center">
        <p className="text-sm text-gray-500">
          © Copyright Hark Dhami 2026. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
