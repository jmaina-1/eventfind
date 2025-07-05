import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./pages.css";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser();

      if (user) {
        setCurrentUser(user);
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
    if (!event || !currentUser) return;

    const intaSend = new window.IntaSend({
      publicAPIKey: "ISPubKey_test_a4d1a389-e6fc-411c-bf16-f4df56d23d6b",
      live: false,
    });

    let hasCompleted = false;

    const handleTicketSave = async (invoiceId) => {
      const { data: existingTicket } = await supabase
        .from("ticket_sales")
        .select("*")
        .eq("user_id", currentUser.id)
        .eq("event_id", event.id)
        .single();

      if (!existingTicket) {
        await supabase.from("ticket_sales").insert([
          {
            user_id: currentUser.id,
            event_id: event.id,
            amount: event.price,
            invoice_id: invoiceId,
            status: "paid",
          },
        ]);
      } else {
        console.log("⚠️ Ticket already exists. Skipping duplicate insert.");
      }

      window.location.href = "/profile?section=events";
    };

    intaSend
      .on("COMPLETE", async (results) => {
        console.log("✅ Payment complete:", results);
        hasCompleted = true;
        await handleTicketSave(results.invoice_id);
      })
      .on("FAILED", (results) => {
        console.log("❌ Payment failed:", results);
      })
      .on("IN-PROGRESS", (results) => {
        console.log("⌛ Payment in progress:", results);
      });

    const fallbackTimer = setTimeout(async () => {
      if (!hasCompleted) {
        console.warn("⚠️ Fallback triggered due to no COMPLETE signal.");
        await handleTicketSave("FALLBACK-" + Date.now());
      }
    }, 100000);

    return () => clearTimeout(fallbackTimer);
  }, [event, currentUser]);

  if (!event) return <p className="loading-text">Loading event details...</p>;

  return (
    <div className="event-page-container">
      <div className="event-page-header">
        <img
          src={event.image_url}
          alt={event.title}
          className="event-page-image"
        />
      </div>

      <div className="event-page-content">
        <h1 className="event-page-title">{event.title}</h1>

        <div className="event-page-info">
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Category:</strong> {event.category}</p>
          <p><strong>Price:</strong> Ksh. {event.price}</p>
        </div>

        <p className="event-page-description">{event.description}</p>

        {/* ✅ IntaSend Hosted Button */}
        <button
          className="intaSendPayButton book-event-button"
          data-public-key="ISPubKey_test_a4d1a389-e6fc-411c-bf16-f4df56d23d6b"
          data-hosted-payment="true"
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
