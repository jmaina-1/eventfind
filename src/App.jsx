import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/EventPage";
import Login from "./pages/AuthPage";
import Footer from "./components/Footer";
import Profile from "./pages/UserProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/Admin";
import AdminRoute from "./components/AdminRoute";
import { supabase } from "./supabaseClient";

function App() {
  // ✅ Handle admin token from URL (for subdomain login)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      supabase.auth.setSession({
        access_token: token,
        refresh_token: token, // fine for this project
      });

      // Clean the URL
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  return (
    <div className="app-wrapper">
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <AdminRoute requiredRole="admin">
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route path="/event/:id" element={<Events />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
