import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-[300px] min-h-[63vh] relative py-4">
      {/* Active line */}
      <span className="absolute right-0 top-0 h-full w-[1px] bg-gray-300 z-10"></span>

      <div className="flex flex-col">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Women's Feshion
          {/* Active bar */}
          <span
            className={({ isActive }) =>
              isActive ? "absolute right-0 top-0 h-full w-1 bg-black" : "hidden"
            }
          />
        </NavLink>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Men's Feshion
          <span className="absolute right-0 top-0 h-full w-1 bg-black hidden peer-[.active]:block" />
        </NavLink>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Electronics
        </NavLink>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Home & Lifestyle
        </NavLink>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Madicine
        </NavLink>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Sports & Outdoor
        </NavLink>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Baby's & Toy's
        </NavLink>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Groceries & Pets
        </NavLink>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `relative  py-3 text-sm font-medium transition-all
             ${isActive ? "text-black" : "text-gray-500 hover:text-black"}`
          }
        >
          Health & Beauty
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
