// File: src/components/Navbar.jsx
import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">allinevent</div>
      <ul className="menu">
        <li>Home</li>
        <li>Events</li>
        <li>Services</li>
        <li>About Us</li>
        <li>FAQ</li>
      </ul>
      <button className="contact-btn">Contact</button>
    </nav>
  );
}
