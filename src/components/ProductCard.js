import React from "react";

const ProductCard = ({ product }) => {
  const addToCart = () => {
    alert(`${product.name} added to cart 🛒`);
  };

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;