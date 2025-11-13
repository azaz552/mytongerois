import React, { createContext, useReducer, useContext } from "react";
import { products } from "./Products";

const StoreContext = createContext();

const initialState = {
  products,
  cart: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      const item = action.payload;
      const exist = state.cart.find(p => p.id === item.id);
      return {
        ...state,
        cart: exist
          ? state.cart.map(p =>
              p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
            )
          : [...state.cart, { ...item, quantity: 1 }],
      };

    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter(p => p.id !== action.payload) };

    case "CLEAR_CART":
      return { ...state, cart: [] };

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
