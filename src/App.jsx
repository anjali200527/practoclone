import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// --- 1. Base & Auth Pages ---
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

// --- 2. Dashboards ---
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminPanel from "./pages/AdminPanel";

// --- 3. Patient Feature Pages ---
import FindDoctors from "./pages/FindDoctors";
import Medicines from "./pages/Medicines";
import LabTests from "./pages/LabTests";
import VideoConsult from "./pages/VideoConsult";
import HealthVault from "./pages/HealthVault";
import HealthFeed from "./pages/HealthFeed";

// --- 4. Appointments & Medical Services ---
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import AskQuestion from "./pages/AskQuestion";
import OrderMedicine from "./pages/OrderMedicine";
import HealthCheckup from "./pages/HealthCheckup";

// --- 5. Components ---
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        {/* These pages can be seen without logging in */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* IMPORTANT: Signup is where they complete the profile after login */}
        <Route path="/signup" element={<Signup />} />

        {/* ================= PROTECTED ROUTES ================= */}
        {/* Everything inside here requires the 'userToken' to exist */}
        <Route element={<ProtectedRoute />}>
          {/* DASHBOARDS */}
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />

          {/* PATIENT FEATURES */}
          <Route path="/find-doctors" element={<FindDoctors />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/lab-tests" element={<LabTests />} />
          <Route path="/video-consult" element={<VideoConsult />} />
          <Route path="/health-vault" element={<HealthVault />} />
          <Route path="/health-feed" element={<HealthFeed />} />

          {/* SERVICES */}
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book/:id" element={<BookAppointment />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
          <Route path="/ask-question" element={<AskQuestion />} />
          <Route path="/order-medicine" element={<OrderMedicine />} />
          <Route path="/health-checkup" element={<HealthCheckup />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ================= CATCH-ALL ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
