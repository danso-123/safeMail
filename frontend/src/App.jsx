// src/App.jsx
import React, { useState } from "react";
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";

import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import User from "./pages/User";
import HomePage from "./pages/Home";
import Inbox from "./components/Inbox";
import Compose from "./components/Compose";
import Sent from "./components/Sent";
import Spam from "./components/Spam";
import Trash from "./components/Trash";
import Navbar from "./components/Navbar";
import Dashboard from "./components/UserDashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";

import useUserStore from "./store/useUserStore";

function App() {
  const user = useUserStore((state) => state.user);
  const userEmail = user?.email || "";
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    useUserStore.getState().logout();
    navigate("/login");
  };

  return (
    <>
      <Toaster position="top-center" />

      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Top Navbar */}
        <Navbar onToggleDashboard={() => setCollapsed((prev) => !prev)} />

        {/* Body */}
        <div className="flex flex-1">
          {/* Sidebar */}
          {user && <Dashboard collapsed={collapsed} onLogout={handleLogout} />}

          {/* Main content */}
          <main className="flex-1">
            <Routes>
              {/* Root redirects */}
              <Route
                path="/"
                element={user ? <Navigate to="/user" /> : <Navigate to="/home" />}
              />

              {/* Public routes */}
              <Route path="/home" element={<HomePage />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />

              {/* Protected routes */}
              <Route
                path="/user"
                element={
                  <ProtectedRoute>
                    <User />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inbox"
                element={
                  <ProtectedRoute>
                    <Inbox userEmail={userEmail} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/compose"
                element={
                  <ProtectedRoute>
                    <Compose sender={userEmail} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sent"
                element={
                  <ProtectedRoute>
                    <Sent userEmail={userEmail} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/spam"
                element={
                  <ProtectedRoute>
                    <Spam userEmail={userEmail} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trash"
                element={
                  <ProtectedRoute>
                    <Trash userEmail={userEmail} />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
