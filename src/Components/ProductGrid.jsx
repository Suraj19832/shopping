import React from "react";
import ProductCard from "./ProductCard";

const gridClass =
  "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4";

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className={gridClass} role="status" aria-label="Loading products">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="h-72 animate-pulse rounded-xl bg-gray-200 sm:h-96" />
    ))}
  </div>
);

const ProductGrid = ({ products }) => (
  <div className={gridClass}>
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);

export default ProductGrid;
