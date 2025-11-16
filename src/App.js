// App.js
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
        <header className="navbar">
          <span className="navbar-brand">🛒 Mon Tangerois</span>
          <nav>
            <Link to="/">🏠 Accueil</Link> |{" "}
            <Link to="/products">Produits</Link> |{" "}
            <Link to="/cart">Panier</Link> |{" "}
            <Link to="/admin">Admin</Link>
          </nav>
        </header>

        <main style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2025 Mon Tangerois. Tous droits réservés.</p>
        </footer>
      </BrowserRouter>
    </StoreProvider>
  );
}
