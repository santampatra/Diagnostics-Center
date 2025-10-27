"use client";
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import PatientBooking from "./pages/PatientBooking";
import UploadReports from "./pages/UploadReports";
import ReportGenerator from "./pages/ReportGenerator";
import RegisteredPatient from "./pages/RegisteredPatient";

// ✅ Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const adminAuth = localStorage.getItem("adminAuth");
  return adminAuth ? children : <Navigate to="/" replace />;
};

// ✅ Redirect if already logged in
const PublicRoute = ({ children }) => {
  const adminAuth = localStorage.getItem("adminAuth");
  return adminAuth ? <Navigate to="/dashboard" replace /> : children;
};

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Routes location={location} key={location.pathname}>
        {/* 🟩 Admin Login (Public Route) */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <AdminLogin />
            </PublicRoute>
          }
        />

        {/* 🟩 Dashboard (Protected Route) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patientbooking"
          element={
            <ProtectedRoute>
              <PatientBooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/uploadreports"
          element={
            <ProtectedRoute>
              <UploadReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reportgenerator"
          element={
            <ProtectedRoute>
              <ReportGenerator />
            </ProtectedRoute>
          }
        />
        <Route
          path="/registeredpatient"
          element={
            <ProtectedRoute>
              <RegisteredPatient />
            </ProtectedRoute>
          }
        />

        {/* 🟩 Redirect for Undefined Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
