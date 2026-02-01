import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Cart = () => {
  /* ================= Cart State ================= */
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "IPS LCD Gaming Monitor",
      price: 370,
      qty: 1,
      image: assets.monitor,
    },
    {
      id: 2,
      name: "HAVIT HV-G92 Gamepad",
      price: 120,
      qty: 1,
      image: assets.gamingRemote,
    },
  ]);

  /* ================= Functions ================= */
  const increaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };

  const decreaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    );
  };

  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="mt-6 max-w-7xl mx-auto px-4">
      {/* ================= Breadcrumb ================= */}
      <div className="text-sm text-gray-400 flex gap-2">
        <span>Home</span>/<span className="text-black">Cart</span>
      </div>

      {/* ================= Cart Table ================= */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse">
          {/* Header */}
          <thead>
            <tr className="bg-gray-100 text-sm text-left">
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Quantity</th>
              <th className="p-4">Subtotal</th>
              <th className="p-4"></th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} className="border-b">
                {/* Product */}
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt=""
                      className="w-14 h-14 object-contain bg-gray-100 p-2 rounded"
                    />
                    <p className="text-sm font-medium">{item.name}</p>
                  </div>
                </td>

                {/* Price */}
                <td className="p-4 text-sm">${item.price}</td>

                {/* Quantity */}
                <td className="p-4">
                  <div className="flex items-center border rounded-md w-fit">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 border-r hover:bg-gray-100"
                    >
                      −
                    </button>

                    <span className="px-4">{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 border-l hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </td>

                {/* Subtotal */}
                <td className="p-4 text-sm font-medium">
                  ${item.price * item.qty}
                </td>

                {/* Remove */}
                <td className="p-4">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= Total Section ================= */}
      <div className="flex justify-end mt-8">
        <div className="border rounded-md p-6 w-full sm:w-[300px]">
          <div className="flex justify-between my-3 text-sm">
            <span>Sub Total</span>
            <span className="font-semibold">${total}</span>
          </div>
          <hr />
          <div className="flex justify-between my-3 text-sm">
            <span>Shipping</span>
            <span className="font-semibold">Free</span>
          </div>
          <hr />
          <div className="flex justify-between my-3 text-sm">
            <span>Total</span>
            <span className="font-semibold">${total}</span>
          </div>

          <Link
            to="/checkout"
            className="w-full bg-red-600 text-white p-2 rounded-md hover:bg-red-700 transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
