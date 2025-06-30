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
app.post("/api/status", async (req, res) => {
  const { invoice_id } = req.body;

  console.log("Checking payment status for:", invoice_id);

  try {
    const response = await axios.post(
      "https://sandbox.intasend.com/api/status/",
      { invoice_id }, 
      {
        headers: {
          Authorization: `Bearer ${process.env.INTASEND_SECRET_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("✅ Payment status response:", response.data);
    res.json(response.data);
  } catch (error) {
    console.error("❌ Status Check Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to check status", details: error.response?.data });
  }
});




const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
