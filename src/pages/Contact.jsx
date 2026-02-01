import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="mt-5 max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex gap-2">
        <span className="text-sm text-gray-400">Home</span>
        <span className="text-sm text-gray-400">/</span>
        <span className="text-sm text-black">Contact</span>
      </div>

      <div className="mt-15">
        <div className="flex gap-5 justify-between">
          <div className="w-[340px] flex flex-col gap-5 items-start justify-center p-5 shadow-md rounded-sm">
            {/* Left Side */}
            <div className="flex flex-col items-start gap-2">
              <span className="flex items-center gap-2">
                <div className="p-2 bg-red-500 font-bold rounded-full">
                  <img src={assets.Phone} alt="Phone" className="w-4 invert" />
                </div>
                Call To Us
              </span>
              <p className="text-xs font-normal">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-xs font-normal">Phone: +977 9862460586</p>
            </div>

            {/* Right Side */}
            <div className="flex flex-col items-start gap-2">
              <span className="flex items-center gap-2">
                <div className="p-2 bg-red-500 font-bold rounded-full">
                  <img
                    src={assets.message}
                    alt="Message"
                    className="w-4 invert"
                  />
                </div>
                Write To US
              </span>
              <p className="text-xs font-normal">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-xs font-normal">Emails: harkdhami@gmail.com</p>
              <p className="text-xs font-normal">
                Emails: support@exclusive.com
              </p>
            </div>
          </div>

          <div className="w-full flex flex-col gap-5 p-5 shadow-md rounded-sm">
            <div className="flex items-center gap-5">
              <div className="w-full bg-gray-100 rounded-sm">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="outline-none p-1 placeholder:text-gray-400 placeholder:text-xs w-full"
                />
              </div>
              <div className="w-full bg-gray-100 rounded-sm">
                <input
                  type="text"
                  placeholder="Your Email"
                  className="outline-none p-1 placeholder:text-gray-400 placeholder:text-xs w-full"
                />
              </div>
              <div className="w-full bg-gray-100 rounded-sm">
                <input
                  type="text"
                  placeholder="Your Phone"
                  className="outline-none p-1 placeholder:text-gray-400 placeholder:text-xs w-full"
                />
              </div>
            </div>
            <div className="w-full">
              <textarea
                name="Message"
                className="w-full h-[100px] outline-none bg-gray-100 rounded-md text-xs text-gray-500 p-2"
              ></textarea>
            </div>

            <div className="w-full flex justify-end">
              <button className="px-8 py-3 bg-red-500 text-white text-xs rounded-sm">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
