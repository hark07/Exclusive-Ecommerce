import React from "react";
import Sidebar from "../components/Sidebar";
import MainBanner from "../components/MainBanner";
import FlashSale from "../components/FlashSale";
import Categories from "../components/Categories";
import BestSelling from "../components/BestSelling";
import Banner from "../components/Banner";
import OurProduct from "../components/OurProduct";
import NewArival from "../components/NewArival";
import Features from "../components/Features";

const Home = () => {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start px-5">
        <Sidebar />
        <MainBanner />
      </div>
      <FlashSale />
      <Categories />
      <BestSelling />
      <Banner />
      <OurProduct />
      <NewArival />
      <Features />
    </div>
  );
};

export default Home;
