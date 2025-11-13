import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <h1>Bienvenue sur Tangerois.ma</h1>
      <p>Découvrez nos meilleurs produits électroménagers à prix compétitifs !</p>
      <Link to="/products" className="btn">Voir les produits</Link>
    </div>
  );
}
