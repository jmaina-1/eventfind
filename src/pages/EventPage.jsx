import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import MpesaPayment from "../components/MpesaPayment";
import "./pages.css";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingPayment, setLoadingPayment] = useState(false);


const handlePaymentResponse = async (data) => {
  console.log("Initial payment response:", data);
  setShowModal(false); // Hide modal immediately);
  console.log("🔄 Starting loading...");
  setLoadingPayment(true); // Show loading message/spinner

  const invoiceId = data?.invoice?.invoice_id;
  if (!invoiceId) {
    setLoadingPayment(false);
    alert("Payment failed to start.");
    return;
  }

  const maxRetries = 30;
  let attempts = 0;
  let paymentStatus = "PENDING";

  while (attempts < maxRetries) {
    try {
      const statusResponse = await fetch(
        `http://localhost:5000/api/payment-status/${invoiceId}`,
        console.log("🔍 Checking invoice ID:", invoiceId)

      );
      const result = await statusResponse.json();
      console.log(`Attempt ${attempts + 1}:`, result);

      if (result.status === "PAID") {
        paymentStatus = "PAID";
        break;
      }
    } catch (error) {
      console.error("Error checking payment status:", error);
    }

    attempts++;
    await new Promise((r) => setTimeout(r, 3000)); // 3 seconds
  }

  setLoadingPayment(false); // Done waiting, hide loading

  if (paymentStatus === "PAID") {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return alert("User not found.");

    await supabase.from("rsvp").insert([
      {
        user_id: user.id,
        event_id: event.id,
        phone: phoneNumber,
      },
    ]);

    await supabase.from("ticket_sales").insert([
      {
        user_id: user.id,
        event_id: event.id,
        amount: event.price,
        invoice_id: invoiceId,
        status: "PAID",
      },
    ]);

    alert("🎉 Payment successful! Your ticket has been booked.");
  } else {
    alert("⚠️ Payment was not completed. Try again.");
  }
};


  useEffect(() => {
   const fetchPhoneNumber = async () => {
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (user) {
      setCurrentUser(user);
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
      <p>Confirm your phone number and proceed:</p>

      <input
        type="tel"
        value={phoneNumber ?? ""}
        onChange={(e) => setPhoneNumber(e.target.value)}
        className="phone-input"
        placeholder="Enter your phone number"
      />

      <div className="modal-buttons">
        {/* Trigger payment component */}
        <MpesaPayment
          amount={event.price}
          phone={phoneNumber}
          email={currentUser.email || "test@example.com"} // or get from user
          onPaid={handlePaymentResponse}
        />

        <button onClick={() => setShowModal(false)} className="cancel-button">
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

      {/* Loading State */}
      {loadingPayment && (
        <div className="loading-overlay">
          <div className="loading-message">
            <div className="spinner">
              <p>Processing payment, please wait...</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
