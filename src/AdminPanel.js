import React from "react";
import { useStore } from "./StoreContext";

export default function AdminPanel() {
  const { state } = useStore();
  return (
    <div className="page admin">
      <h2>Admin - Gestion des Produits</h2>
      {state.products.map(p => (
        <div key={p.id} className="card">
          <h4>{p.name}</h4>
          <p>{p.price} DH</p>
        </div>
      ))}
    </div>
  );
}
