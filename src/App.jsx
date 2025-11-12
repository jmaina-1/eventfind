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
  // Detect admin subdomain
  const isAdminSubdomain = window.location.hostname.startsWith("admin.");

  // ✅ Handle admin token from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      supabase.auth.setSession({
        access_token: token,
        refresh_token: token, // fine for this project
      });

      // Clean the URL to remove token
      const currentPath = window.location.pathname; // keep /admin if present
      window.history.replaceState({}, document.title, currentPath);
    }
  }, []);

  return (
    <div className="app-wrapper">
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            {/* Home and user routes (main site) */}
            {!isAdminSubdomain && (
              <>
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
              </>
            )}

            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <AdminRoute requiredRole="admin">
                  <AdminDashboard />
                </AdminRoute>
              }
            />

            {/* Event detail route */}
            <Route path="/event/:id" element={<Events />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
