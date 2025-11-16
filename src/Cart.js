// Cart.js
import React from "react";
import { useStore } from "./StoreContext";

export default function Cart() {
  const { state, dispatch } = useStore();
  const total = state.cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  const increase = (id) => {
    const item = state.cart.find((c) => c.id === id);
    if (!item) return;
    dispatch({ type: "UPDATE_CART_QUANTITY", payload: { id, quantity: item.quantity + 1 } });
  };

  const decrease = (id) => {
    const item = state.cart.find((c) => c.id === id);
    if (!item) return;
    const newQty = item.quantity - 1;
    dispatch({ type: "UPDATE_CART_QUANTITY", payload: { id, quantity: newQty } });
  };

  return (
    <div className="page">
      <h2>Mon Panier</h2>
      {state.cart.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <>
          {state.cart.map((p) => (
            <div key={p.id} className="cart-item">
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <img src={p.image} alt={p.name} style={{ width: 80, height: 80, objectFit: "cover" }} />
                <div>
                  <h4>{p.name}</h4>
                  <p>
                    {p.price} DH x {p.quantity} = {p.price * p.quantity} DH
                  </p>
                </div>
              </div>

              <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                <button onClick={() => decrease(p.id)} className="btn-secondary">
                  -
                </button>
                <span style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 6 }}>
                  {p.quantity}
                </span>
                <button onClick={() => increase(p.id)} className="btn-secondary">
                  +
                </button>

                <button
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: p.id })}
                  className="btn-danger"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}

          <h3>Total : {total} DH</h3>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => dispatch({ type: "CLEAR_CART" })} className="btn">
              Vider le panier
            </button>

            <button
              onClick={() => {
                dispatch({ type: "PLACE_ORDER" });
                alert("Commande passée (simulée) — merci !");
              }}
              className="btn-primary"
            >
              Commander
            </button>
          </div>
        </>
      )}
    </div>
  );
}
