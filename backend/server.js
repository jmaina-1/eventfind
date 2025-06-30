// backend/server.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// STK PUSH Endpoint
app.post("/api/stk-push", async (req, res) => {
  const { amount, phone_number, email } = req.body;

  try {
    const response = await axios.post(
      "https://sandbox.intasend.com/api/v1/payment/mpesa-stk-push/",
      {
        amount,
        phone_number,
        email,
        currency: "KES",
        narrative: "Event Payment",
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.INTASEND_SECRET_KEY}`,
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("STK Push Backend Error:", error.response?.data || error.message);
    res.status(500).json({ error: "STK push failed", details: error.response?.data });
  }
});
app.get("/api/payment-status/:invoice_id", async (req, res) => {
  const { invoice_id } = req.params;

  console.log("Checking payment status for:", invoice_id);
  console.log("Using secret:", process.env.INTASEND_SECRET_KEY);

  try {
    const response = await axios.get(
      `https://sandbox.intasend.com/api/v1/payment-status/${invoice_id}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.INTASEND_SECRET_KEY}`,
        },
      }
    );

    console.log("✅ Payment status response:", response.data);
    res.json(response.data);
  } catch (error) {
    console.error("❌ Status Check Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to check status" });
  }
});



const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
