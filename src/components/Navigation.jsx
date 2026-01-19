import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navigation.css";

function Navigation() {
  return (
    <nav className="nav">
      <div className="nav-left">
        <span className="logo-icon">🎬</span>
        <h1 className="logo">MovieFlix</h1>
      </div>

      <div className="nav-right">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/favorites" className="nav-link">
          Favorites
        </NavLink>
      </div>
    </nav>
  );
}

export default Navigation;
