import React, { useState } from "react";
import { assets } from "../assets/assets";

const CheckoutPage = () => {
  /* ================= Cart Data ================= */
  const cartItems = [
    {
      id: 1,
      name: "HAVIT HV-G92 Gamepad",
      price: 120,
      image: assets.gamingRemote,
    },
    {
      id: 2,
      name: "IPS LCD Gaming Monitor",
      price: 370,
      image: assets.monitor,
    },
  ];

  /* ================= States ================= */
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    phone: "",
    email: "",
    saveInfo: false,
  });

  const [payment, setPayment] = useState("bank");
  const [coupon, setCoupon] = useState("");

  /* ================= Calculations ================= */
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  /* ================= Handlers ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOrder = () => {
    console.log({ form, payment, coupon });
    alert("Order placed successfully!");
  };

  return (
    <div className="mt-6 max-w-7xl mx-auto px-4">
      {/* ================= Breadcrumb ================= */}
      <div className="text-sm text-gray-400 flex gap-2">
        <span>Account</span>/<span>My Account</span>/<span>Product</span>/
        <span>View Cart</span>/<span className="text-black">Checkout</span>
      </div>

      <h2 className="text-2xl font-semibold mt-8">Billing Details</h2>

      {/* ================= Main Layout ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
        {/* ================= LEFT FORM ================= */}
        <div className="flex flex-col gap-4">
          {[
            { label: "Full Name", name: "fullName" },
            { label: "Company Name", name: "company" },
            { label: "Street Address", name: "address" },
            { label: "Apartment, floor, etc. (Optional)", name: "apartment" },
            { label: "Town / City", name: "city" },
            { label: "Phone Number", name: "phone" },
            { label: "Email Address", name: "email", type: "email" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="text-xs text-gray-500 mb-1">
                {field.label}
              </label>
              <input
                type={field.type || "text"}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                className="bg-gray-100 p-3 rounded-md outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          ))}

          {/* Save Info */}
          <label className="flex items-center gap-2 text-sm text-gray-600 mt-2">
            <input
              type="checkbox"
              name="saveInfo"
              checked={form.saveInfo}
              onChange={handleChange}
            />
            Save this information for faster check-out next time
          </label>
        </div>

        {/* ================= RIGHT ORDER SUMMARY ================= */}
        <div className="border rounded-lg p-6 shadow-sm h-fit">
          {/* Cart Items */}
          <div className="flex flex-col gap-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center gap-4"
              >
                <div className="flex items-center gap-3">
                  <img src={item.image} alt="" className="w-12" />
                  <p className="text-sm font-medium">{item.name}</p>
                </div>
                <p className="font-medium">${item.price}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
            </div>

            <hr />

            <div className="flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>

          {/* ================= Payment ================= */}
          <div className="mt-6 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={payment === "bank"}
                onChange={() => setPayment("bank")}
              />
              <span className="text-sm font-medium">Bank</span>
              <img src={assets.Pay} alt="" className="h-6 ml-auto" />
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={payment === "cod"}
                onChange={() => setPayment("cod")}
              />
              <span className="text-sm font-medium">Cash on Delivery</span>
            </label>
          </div>

          {/* ================= Coupon ================= */}
          <div className="flex gap-3 mt-6">
            <input
              type="text"
              placeholder="Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="flex-1 border p-2 rounded-md outline-none"
            />

            <button className="bg-red-500 text-white px-4 rounded-md hover:bg-red-600 transition">
              Apply
            </button>
          </div>

          {/* ================= Order Button ================= */}
          <button
            onClick={handleOrder}
            className="w-full mt-6 bg-red-600 text-white py-3 rounded-md font-medium hover:bg-red-700 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
