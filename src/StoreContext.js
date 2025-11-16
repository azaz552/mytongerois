// StoreContext.js
import React, { createContext, useReducer, useContext } from "react";
import { products as initialProducts } from "./Products";

const StoreContext = createContext();

export const initialState = {
  products: initialProducts,
  cart: [],
  orders: [], // pour simuler les commandes (MVP)
};

function reducer(state, action) {
  switch (action.type) {
    /* ===== Cart ===== */
    case "ADD_TO_CART": {
      const item = action.payload;
      const exist = state.cart.find((p) => p.id === item.id);
      return {
        ...state,
        cart: exist
          ? state.cart.map((p) =>
              p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
            )
          : [...state.cart, { ...item, quantity: 1 }],
      };
    }

    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter((p) => p.id !== action.payload) };

    case "CLEAR_CART":
      return { ...state, cart: [] };

    case "UPDATE_CART_QUANTITY": {
      // payload: { id, quantity }
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, cart: state.cart.filter((p) => p.id !== id) };
      }
      return {
        ...state,
        cart: state.cart.map((p) => (p.id === id ? { ...p, quantity } : p)),
      };
    }

    case "PLACE_ORDER": {
      // create a simple order object (MVP)
      if (state.cart.length === 0) return state;
      const total = state.cart.reduce((s, it) => s + it.price * it.quantity, 0);
      const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: state.cart,
        total,
        status: "received",
      };
      return {
        ...state,
        cart: [],
        orders: [...state.orders, order],
      };
    }

    /* ===== Admin / Products ===== */
    case "ADD_PRODUCT": {
      const newProduct = { ...action.payload, id: Date.now() };
      return { ...state, products: [...state.products, newProduct] };
    }

    case "UPDATE_PRODUCT": {
      // payload: full product object
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    }

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
        // Also remove from cart if exists
        cart: state.cart.filter((c) => c.id !== action.payload),
      };

    default:
      return state;
  }
}

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
export default StoreContext;
