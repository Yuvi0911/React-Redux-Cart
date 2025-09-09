import React from "react";
import products from "../data/product";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  return (
    <div>
      <h1>All Products</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductsPage;
