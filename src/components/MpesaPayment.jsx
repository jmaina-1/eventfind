import React from "react";
import axios from "axios";

export default function MpesaPayment({ amount, phone, email, onPaid }) {
  const handleMpesaPayment = async () => {
    try {
const response = await axios.post(
  "http://localhost:5000/api/stk-push",  // 👈 Your local backend endpoint
  {
    amount: 1,
    phone_number: phone || "254712345678",
    email: email || "user@example.com",
  }
);


      alert("M-Pesa STK Push sent! Check your phone.");
      console.log("STK Push initiated:", response.data);

      // Optionally notify parent component
      if (onPaid) {
        onPaid(response.data); // passes invoice_id etc.
      }
    } catch (error) {
      console.error("STK Push Error:", error.response?.data || error.message);
      alert("Failed to send M-Pesa prompt");
    }
  };

  return (
    <button onClick={handleMpesaPayment}>
      Pay KES {amount} via M-Pesa
    </button>
  );
  
}
