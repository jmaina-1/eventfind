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
  // ✅ Detect admin subdomain
  const isAdminSubdomain = window.location.hostname.startsWith("admin.");

  // ✅ Handle Supabase token passed via URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      supabase.auth.setSession({
        access_token: token,
        refresh_token: token, // ok for this project (short-term session)
      });

      // Clean the URL after setting the session
      const currentPath = window.location.pathname;
      window.history.replaceState({}, document.title, currentPath);
    }
  }, []);

  return (
    <div className="app-wrapper">
      <Router>
        {/* Show Navbar and Footer only on main site */}
        {!isAdminSubdomain && <Navbar />}

        <div className="main-content">
          <Routes>
            {/* 🌐 Main site routes */}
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
                <Route path="/event/:id" element={<Events />} />
              </>
            )}

            {/* 🧑‍💼 Admin routes (only active on admin subdomain) */}
            {isAdminSubdomain && (
              <Route
                path="/admin"
                element={
                  <AdminRoute requiredRole="admin">
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
            )}
          </Routes>
        </div>

        {!isAdminSubdomain && <Footer />}
      </Router>
    </div>
  );
}

export default App;
