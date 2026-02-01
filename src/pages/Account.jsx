import React from "react";

const Account = () => {
  return (
    <section className="bg-gray-50 min-h-screen py-10">

      {/* Container */}
      <div className="max-w-[1200px] mx-auto px-5">

        {/* ================= Top Bar ================= */}
        <div className="flex justify-between text-sm text-gray-500 mb-8">
          <p>
            Home <span className="mx-2">/</span>{" "}
            <span className="text-black font-medium">My Account</span>
          </p>

          <p>
            Welcome! <span className="text-red-500 font-medium">Harish Dhami</span>
          </p>
        </div>

        {/* ================= Layout ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* ================= Sidebar ================= */}
          <div className="space-y-8 text-sm">

            {/* Manage */}
            <div>
              <h3 className="font-semibold mb-3 text-black">
                Manage My Account
              </h3>

              <ul className="space-y-2 pl-3 text-gray-500">
                <li className="text-red-500 cursor-pointer">My Profile</li>
                <li className="hover:text-black cursor-pointer">Address Book</li>
                <li className="hover:text-black cursor-pointer">
                  My Payment Options
                </li>
              </ul>
            </div>

            {/* Orders */}
            <div>
              <h3 className="font-semibold mb-3 text-black">My Orders</h3>

              <ul className="space-y-2 pl-3 text-gray-500">
                <li className="hover:text-black cursor-pointer">My Returns</li>
                <li className="hover:text-black cursor-pointer">
                  My Cancellations
                </li>
              </ul>
            </div>

            {/* Wishlist */}
            <div>
              <h3 className="font-semibold text-black cursor-pointer">
                My Wishlist
              </h3>
            </div>
          </div>

          {/* ================= Profile Form ================= */}
          <div className="md:col-span-3 bg-white rounded-md shadow-md p-8">

            <h2 className="text-red-500 font-semibold mb-6">
              Edit Your Profile
            </h2>

            {/* Form */}
            <form className="space-y-6">

              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600">First Name</label>
                  <input
                    type="text"
                    defaultValue="Harish"
                    className="w-full mt-2 bg-gray-100 px-4 py-2 rounded-md outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Last Name</label>
                  <input
                    type="text"
                    defaultValue="Dhami"
                    className="w-full mt-2 bg-gray-100 px-4 py-2 rounded-md outline-none"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <input
                    type="email"
                    defaultValue="harishdhami@gmail.com"
                    className="w-full mt-2 bg-gray-100 px-4 py-2 rounded-md outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Address</label>
                  <input
                    type="text"
                    defaultValue="Bhimdatt-18, Kanchanpur, Nepal"
                    className="w-full mt-2 bg-gray-100 px-4 py-2 rounded-md outline-none"
                  />
                </div>
              </div>

              {/* Password Section */}
              <div className="space-y-4">
                <p className="text-sm text-gray-600 font-medium">
                  Password Changes
                </p>

                <input
                  type="password"
                  placeholder="Current Password"
                  className="w-full bg-gray-100 px-4 py-2 rounded-md outline-none"
                />

                <input
                  type="password"
                  placeholder="New Password"
                  className="w-full bg-gray-100 px-4 py-2 rounded-md outline-none"
                />

                <input
                  type="password"
                  placeholder="Confirm New Password"
                  className="w-full bg-gray-100 px-4 py-2 rounded-md outline-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-5 pt-4">
                <button
                  type="button"
                  className="text-gray-500 hover:text-black"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Account;
