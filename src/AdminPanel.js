// AdminPanel.js
import React, { useState } from "react";
import { useStore } from "./StoreContext";

export default function AdminPanel() {
  const { state, dispatch } = useStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const startAdd = () => {
    setEditing(null);
    setForm({ name: "", price: "", category: "", image: "", description: "" });
  };

  const startEdit = (p) => {
    setEditing(p.id);
    setForm({
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.image,
      description: p.description,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category,
      image: form.image,
      description: form.description,
    };

    if (editing) {
      dispatch({ type: "UPDATE_PRODUCT", payload: { ...payload, id: editing } });
      setEditing(null);
    } else {
      dispatch({ type: "ADD_PRODUCT", payload });
    }

    setForm({ name: "", price: "", category: "", image: "", description: "" });
  };

  return (
    <div className="page">
      <h2 style={{ textAlign: "center" }} className="title">Admin Panel</h2>

      <div  className="grid"style={{ display: "flex", gap: 30 }} >
        <div style={{ flex: 1 }}>
          <h3>{editing ? "Modifier produit" : "Ajouter produit"}</h3>
          <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
            <input placeholder="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input placeholder="Prix" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            <input placeholder="Catégorie" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn" type="submit">{editing ? "Enregistrer" : "Ajouter"}</button>
              <button type="button" onClick={startAdd} className="btn-secondary">Annuler</button>
            </div>
          </form>
        </div>

        <div style={{ flex: 1 }}>
          <h3>Liste des produits</h3>
          {state.products.map((p) => (
            <div key={p.id} style={{ borderBottom: "1px solid #eee", padding: "8px 0" }}>
              <strong>{p.name}</strong> — {p.price} DH
              <div style={{ marginTop: 6 }}>
                <button className="btn-secondary" onClick={() => startEdit(p)}>Modifier</button>
                <button
                  className="btn-danger"
                  onClick={() => {
                    if (window.confirm("Supprimer ce produit ?")) {
                      dispatch({ type: "DELETE_PRODUCT", payload: p.id });
                    }
                  }}
                  style={{ marginLeft: 8 }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
