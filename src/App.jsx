// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import EventGrid from "./components/EventGrid";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />

      <section className="section">
        <h2 className="section-title">EVENTS</h2>
        <div className="filters">
          <button>All</button>
          <button>Private</button>
          <button>Indoor</button>
          <button>Outdoor</button>
        </div>
        <EventGrid type="events" />
      </section>

      <section className="section">
        <h2 className="section-title">SERVICES</h2>
        <EventGrid type="services" />
      </section>

      <Footer />
    </div>
  );
}
 
export default App;
