import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { StoreProvider } from "./StoreContext";
import Home from "./Home";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";
import AdminPanel from "./AdminPanel";
import "./App.css";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <header>
          <Link to="/">🏠 Accueil</Link> | 
          <Link to="/products"> Produits</Link> | 
          <Link to="/cart"> Panier</Link> | 
          <Link to="/admin"> Admin</Link>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
      </BrowserRouter>
    </StoreProvider>
  );
}
