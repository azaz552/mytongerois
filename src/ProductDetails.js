import React from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "./StoreContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const product = state.products.find(p => p.id === parseInt(id));

  if (!product) return <p>Produit introuvable</p>;

  return (
    <div className="page">
      <img src={product.image} alt={product.name} width="300" />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>{product.price} DH</h3>
      <button
        onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
        className="btn"
      >
        Ajouter au panier
      </button>
      <Link to="/cart" className="btn-secondary">Voir le panier</Link>
    </div>
  );
}
