import React from "react";
import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-300">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-5 py-4">
        {/* LEFT */}
        <h2 className="text-2xl font-bold">Exclusive</h2>

        {/* CENTER */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `pb-1 ${
                isActive
                  ? "text-black border-b-2 border-black"
                  : "text-gray-600 hover:text-black"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/product"
            className={({ isActive }) =>
              `pb-1 ${
                isActive
                  ? "text-black border-b-2 border-black"
                  : "text-gray-600 hover:text-black"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `pb-1 ${
                isActive
                  ? "text-black border-b-2 border-black"
                  : "text-gray-600 hover:text-black"
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `pb-1 ${
                isActive
                  ? "text-black border-b-2 border-black"
                  : "text-gray-600 hover:text-black"
              }`
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `pb-1 ${
                isActive
                  ? "text-black border-b-2 border-black"
                  : "text-gray-600 hover:text-black"
              }`
            }
          >
            Sign Up
          </NavLink>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search Products"
              className="hidden sm:block rounded-md px-3 py-1 text-sm outline-none bg-gray-100"
            />
            <img
              src={assets.search}
              alt="Search"
              className="absolute w-5 cursor-pointer top-1 right-2 hidden sm:block"
            />
          </div>

          {/* Wishlist */}
          <Link to="/wishlist" className="relative cursor-pointer">
            <img src={assets.wishlist} alt="Wishlist" className="w-6" />
            <span className="absolute -top-2 left-3 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
              5
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative cursor-pointer">
            <img src={assets.cart} alt="Cart" className="w-6" />
            <span className="absolute -top-2 left-3 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
              5
            </span>
          </Link>

          {/* User with Dropdown */}
          <div className="relative group">
            <img src={assets.user} alt="User" className="w-6 cursor-pointer" />

            {/* Dropdown */}
            <div className="absolute right-0 mt-3 w-52 p-1 bg-white shadow-lg rounded-md border text-sm hidden group-hover:block z-50">
              <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">
                Manage My Account
              </Link>

              <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">
                My Order
              </Link>

              <Link
                to="/cancellation"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                My Cancellation
              </Link>

              <Link to="/reviews" className="block px-4 py-2 hover:bg-gray-100">
                My Review
              </Link>

              <button className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
