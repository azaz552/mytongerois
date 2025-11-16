// Home.js
import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "./StoreContext";

export default function Home() {
  const { state } = useStore();
  const categories = [...new Set(state.products.map((p) => p.category))];

  return (
    <div className="page">
      <section className="hero">
        <h1>Bienvenue chez Mon Tangerois</h1>
        <p>Électroménager, promo & livraison — MVP React</p>
        <Link to="/products" className="btn-cta">Voir les produits</Link>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Catégories</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {categories.map((c) => (
            <Link key={c} to={`/products`} className="category-chip">
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Produits populaires</h2>
        <div className="grid">
          {state.products.slice(0, 4).map((p) => (
            <div key={p.id} className="card small">
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <p>{p.price} DH</p>
              <Link to={`/products/${p.id}`} className="btn-small">Détails</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
