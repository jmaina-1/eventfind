import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./pages.css";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(null);

  useEffect(() => {
   const fetchPhoneNumber = async () => {
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (user) {
      const { data, error } = await supabase
        .from("users")
        .select("phone")
        .eq("id", user.id)
        .single();

      if (!error && data?.phone) {
        setPhoneNumber(data.phone);
      }
    } else {
      console.error("No user logged in:", userError?.message);
    }
  };
    fetchPhoneNumber();
    const fetchEvent = async () => {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Error fetching event:", error.message);
      } else {
        setEvent(data);
      }
    };

    fetchEvent();
  }, [id]);

  const handleBooking = () => {
    setShowModal(true);
  };

  const handlePayment = () => {
    alert(`Payment initiated for ${event.tittle} using ${phoneNumber}`);
    setShowModal(false);
    // Optional: send booking info to Supabase or your backend
  };

  if (!event) return <p className="loading-text">Loading event details...</p>;

  return (
    <div className="event-page-container">
      <div className="event-page-header">
        <img
          src={event.image_url || "https://via.placeholder.com/800x400"}
          alt={event.tittle}
          className="event-page-image"
        />
      </div>

      <div className="event-page-content">
        <h1 className="event-page-title">{event.tittle}</h1>

        <div className="event-page-info">
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Category:</strong> {event.category}</p>
          <p><strong>Price:</strong> Ksh. {event.price}</p>
        </div>

        <p className="event-page-description">{event.description}</p>

        <button className="book-event-button" onClick={handleBooking}>
          Book This Event
        </button>

        <Link to="/" className="back-link">← Back to All Events</Link>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Pay with M-Pesa</h2>
            <p>Enter your phone number to proceed:</p>
            <input
              type="tel"
              value={phoneNumber ?? ""}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="phone-input"
              placeholder="Enter your phone number"
            />
            <div className="modal-buttons">
              <button onClick={handlePayment} className="pay-button">Confirm Payment</button>
              <button onClick={() => setShowModal(false)} className="cancel-button">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
