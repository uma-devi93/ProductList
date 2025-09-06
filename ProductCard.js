import React, { useState } from 'react';

const ProductCard = ({ product, handleAddToCart }) => {
  const [quantity, setQuantity] = useState(1); 

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1)); 

  return (
    <div className="border rounded-lg shadow-lg p-4 flex flex-col items-center">
      <img src={product.image} alt={product.name} className=" border rounded-lg w-32 h-32 mb-3" />
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-red-600">₹{product.price}</p>
      <p className="text-sm">Category: 📂 {product.category}</p>
      <p className="text-yellow-500">Rating: {product.rating}</p>

      {/* Counter */}
      <div className="flex items-center mt-3 space-x-4">
        <button
          onClick={decrement}
          className="px-3 py-1 bg-gray-200 text-lg rounded hover:bg-gray-300"
        >
          -
        </button>
        <span className="text-lg font-medium">{quantity}</span>
        <button
          onClick={increment}
          className="px-3 py-1 bg-gray-200 text-lg rounded hover:bg-gray-300"
        >
          +
        </button>
      </div>

      {/* Add to Cart */}
      <button
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700"
        onClick={() => handleAddToCart(product, quantity)} // Pass quantity too!
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
