import React from "react";
import { useStore } from "./StoreContext";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const { state } = useStore();

  return (
    <div className="page">
      <h2>Nos Produits</h2>
      <div className="grid">
        {state.products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
