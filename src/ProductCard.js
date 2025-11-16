// ProductCard.js
import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "./StoreContext";

export default function ProductCard({ product }) {
  const { dispatch } = useStore();

  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} DH</p>

      <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
        <Link to={`/products/${product.id}`} className="btn">
          Voir détails
        </Link>
        <button
          className="btn-secondary"
          onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
        >
          Ajouter
        </button>
      </div>
    </div>
  );
}
