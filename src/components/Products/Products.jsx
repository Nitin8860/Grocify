import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from "../ProductList/ProductList";
import Cards from "../Cards/Cards";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

const Products = () => {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Seafood"];
  const [activeTab, setActiveTab] = useState("All");

  let filteredItem =
    activeTab === "All"
      ? ProductList
      : ProductList.filter((item) => item.category === activeTab);

  const renderCard = filteredItem.slice(0, 8).map((product) => {
    return (
      <Cards
        image={product.image}
        title={product.title}
        price={product.price}
      />
    );
  });

  return (
    <section>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Products" />

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-5 mt-10 ">
          {categories.map((category) => {
            return (
              <button
                onClick={() => setActiveTab(category)}
                key={category}
                className={`${
                  activeTab === category
                    ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white"
                    : "bg-zinc-100"
                } cursor-pointer rounded-lg px-5 py-2 text-lg `}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Listing */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-9 mt-20">
          {renderCard}
        </div>

        <div className="mt-15 mx-auto w-fit">
          <Link
            to='/allproducts'
            className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
