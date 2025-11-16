import React, { useState } from "react";
import { useStore } from "./StoreContext";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const { state } = useStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  // Récupération des catégories uniques
  const categories = ["Toutes", ...new Set(state.products.map(p => p.category))];

  // Filtrage des produits selon recherche + catégorie
  const filteredProducts = state.products.filter(p => {
    const matchCategory = category === "Toutes" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="page">
      <h2>Nos Produits</h2>

      {/* Barre de recherche et filtre */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        >
          {categories.map((c, i) => (
            <option key={i} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Grille des produits filtrés */}
      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => <ProductCard key={p.id} product={p} />)
        ) : (
          <p>Aucun produit trouvé.</p>
        )}
      </div>
    </div>
  );
}
