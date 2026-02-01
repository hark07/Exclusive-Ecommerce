import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const SignUp = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 mt-16">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* LEFT IMAGE */}
        <div className="w-full flex justify-center">
          <img
            src={assets.sideLoginImg}
            alt="Signup"
            className="w-[400px] object-contain"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="w-full max-w-[400px]">
          <h2 className="text-3xl font-semibold mb-2">Create an Account</h2>
          <p className="text-gray-500 mb-8">Enter your details below</p>

          {/* Inputs */}
          <div className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Name"
              className="border-b border-gray-300 outline-none py-2 focus:border-black"
            />

            <input
              type="text"
              placeholder="Email or Phone Number"
              className="border-b border-gray-300 outline-none py-2 focus:border-black"
            />

            <input
              type="password"
              placeholder="Password"
              className="border-b border-gray-300 outline-none py-2 focus:border-black"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-4 mt-8">
            <button className="bg-red-500 text-white py-3 rounded-md hover:bg-red-600 transition">
              Create Account
            </button>

            <button className="flex items-center justify-center gap-3 border py-3 rounded-md hover:bg-gray-100 transition">
              <img src={assets.Google} alt="google" className="w-5" />
              Sign up with Google
            </button>
          </div>

          {/* Footer */}
          <p className="text-sm text-gray-600 mt-6 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-black font-medium underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
