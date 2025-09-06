import React, { useState } from 'react';
import ProductData from './data';
import ProductCard from './ProductCard';
import Filters from './Filters';

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  // Filtering
  let filteredProducts = ProductData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category) {
    filteredProducts = filteredProducts.filter((p) => p.category === category);
  }

  // Sorting
  if (sort === 'lowTOHigh') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'highTOlow') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Add to Cart Handler
  const handleAddToCart = (product) => {
    console.log(`Added to Cart: ${product.name}`);
  };

  return (
    <div className="p-6">
      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            handleAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
