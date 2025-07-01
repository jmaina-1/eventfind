import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./pages.css";

import "intasend-inlinejs-sdk";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser();

      if (user) {
        setCurrentUser(user);
        const { data } = await supabase
          .from("users")
          .select("phone")
          .eq("id", user.id)
          .single();
        if (data?.phone) setPhoneNumber(data.phone);
      } else {
        console.error("No user:", error?.message);
      }
    };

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

    fetchUserData();
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (event && currentUser) {
      const intaSend = new window.IntaSend({
        publicAPIKey: "INTASEND_PUBLIC_KEY_HERE", // 🔁 Replace with your real public key
        live: false,
      });

      intaSend
        .on("COMPLETE", async (res) => {
          console.log("✅ Payment complete:", res);

          await supabase.from("rsvp").insert([
            { user_id: currentUser.id, event_id: event.id, phone: phoneNumber },
          ]);

          await supabase.from("ticket_sales").insert([
            {
              user_id: currentUser.id,
              event_id: event.id,
              amount: event.price,
              invoice_id: res.invoice.invoice_id,
              status: "PAID",
            },
          ]);

          alert("🎉 Ticket booked successfully!");
        })
        .on("FAILED", (res) => {
          console.log("❌ Payment failed:", res);
          alert("Payment failed. Please try again.");
        })
        .on("IN-PROGRESS", () => {
          console.log("Processing...");
        });
    }
  }, [event, currentUser, phoneNumber]);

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

        {/* 🔁 IntaSend Button */}
        <button
          className="intaSendPayButton book-event-button"
          data-amount={event.price}
          data-currency="KES"
          data-email={currentUser?.email || "demo@example.com"}
        >
          Book This Event
        </button>

        <Link to="/" className="back-link">← Back to All Events</Link>
      </div>
    </div>
  );
}
