import React, { useState } from "react";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";
import Filter from "../components/Filter";

const Home = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter(product => {
    return (
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div>
      <h1>Product Listing</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <Filter setCategory={setCategory} />

      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;