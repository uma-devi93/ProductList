import React from 'react';

const Filters = ({ search, setSearch, category, setCategory, sort, setSort }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search */}
      <input
        type="text"
        placeholder=" 🔍Search product..."
        className="border p-2 rounded-lg flex-1"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category */}
      <select
        className="border p-2 rounded-lg"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="kids">Kids</option>
      </select>

      {/* Sorting */}
      <select
        className="🔃border p-2 rounded-lg"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort By</option>
        <option value="lowTOHigh">Price: Low to High</option>
        <option value="highTOlow">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
};

export default Filters;
