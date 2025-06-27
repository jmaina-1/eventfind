import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";
import "./components.css";

export default function EventGrid() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase
        .from("events")
        .select("id, tittle, description, location, image_url, price, time, category, date");

      if (error) {
        console.error("Error fetching events:", error.message);
      } else {
        setEvents(data);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', textAlign: 'center' }} className="grid">
      {events.length > 0 ? (
        events.map((item) => (
          <Link to={`/event/${item.id}`} key={item.id} className="event-card-link">
            <div className="event-card">
              <img
                src={item.image_url || "https://via.placeholder.com/300x200"}
                alt={item.tittle}
                className="event-image"
                loading="lazy"
              />
              <div className="event-details">
                <h3 className="event-title">{item.tittle}</h3>
                <p className="event-date">{item.date}</p>
                <p className="event-time">{item.time}</p>
                <p className="event-location">{item.location}</p>
                <p className="event-price">Ksh.{item.price}</p>
              </div>
            </div>
          </Link>
        ))
      ) : (
        <p>Loading events...</p>
      )}
    </div>
  );
}
