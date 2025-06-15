import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import EventGrid from "../components/EventGrid";
import Footer from "../components/Footer";
import"./pages.css";

export default function Home() {
    return (
        <div className="app">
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
    
         
          <Footer />
        </div>
      );
}