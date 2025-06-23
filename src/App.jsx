import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Login from "./pages/AuthPage";
import Footer from "./components/Footer";
import Profile from"./pages/UserProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/Admin";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<ProtectedRoute> <Profile /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminRoute requiredRole="admin"> <AdminDashboard /></AdminRoute>} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
