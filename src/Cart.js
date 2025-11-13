import React from "react";
import { useStore } from "./StoreContext";

export default function Cart() {
  const { state, dispatch } = useStore();
  const total = state.cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <div className="page">
      <h2>Mon Panier</h2>
      {state.cart.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <>
          {state.cart.map(p => (
            <div key={p.id} className="cart-item">
              <h4>{p.name}</h4>
              <p>{p.price} DH x {p.quantity}</p>
              <button
                onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: p.id })}
                className="btn-danger"
              >
                Supprimer
              </button>
            </div>
          ))}
          <h3>Total : {total} DH</h3>
          <button onClick={() => dispatch({ type: "CLEAR_CART" })} className="btn">
            Commander
          </button>
        </>
      )}
    </div>
  );
}
