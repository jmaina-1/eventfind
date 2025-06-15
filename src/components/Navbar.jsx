// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./components.css";

export default function Navbar() {
  return (
     <header className="header">
      <nav className="navbar-boxed">
        <div className="nav-logo">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            EVENT<span>FIND</span>
          </Link>
        </div>
        <ul className="nav-menu">
          <li>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              Home
            </Link>
          </li>
          <li><a href="#events">Events</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <Link to="/register">
         <button className="nav-register">Register</button>
        </Link>
      </nav>
    </header>
  );
}
