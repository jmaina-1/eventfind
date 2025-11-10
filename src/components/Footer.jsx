import React from "react";
import "./components.css"; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        event<span className="orange">find</span>
      </div>

      <div className="footer-links">
        <a href="/Privacy Policy">Privacy Policy</a>|
        <a href="/Terms of Service">Terms of Service</a>|
        <a href="/help">Help</a>
      </div>
      <p className="footer-text">© 2025 Event Find. All rights reserved.</p>
    </footer>
  );
}
