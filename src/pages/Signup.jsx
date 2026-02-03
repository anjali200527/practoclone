import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({
    fullName: "",
    extraInfo: "",
  });
  const navigate = useNavigate();

  // Redirect to login if they try to access this without a token
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleFinalSignup = (e) => {
    e.preventDefault();

    // 1. Save data to finalize the profile
    localStorage.setItem("userRole", role);
    localStorage.setItem("userName", formData.fullName);
    localStorage.setItem("profileCompleted", "true"); // This activates the "Hi, Name" in Navbar
    localStorage.setItem("extraDetail", formData.extraInfo);

    // 2. Redirect to the correct Dashboard
    if (role === "doctor") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/patient-dashboard");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.progressHeader}>
          <span style={styles.stepDone}>Login ✅</span>
          <span style={styles.stepLine}></span>
          <span style={styles.stepActive}>Sign Up 👤</span>
        </div>

        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.sub}>
          Choose your role and provide your details to get started.
        </p>

        <div style={styles.roleToggle}>
          <button
            type="button"
            style={role === "patient" ? styles.activeTab : styles.inactiveTab}
            onClick={() => setRole("patient")}
          >
            Patient
          </button>
          <button
            type="button"
            style={role === "doctor" ? styles.activeTab : styles.inactiveTab}
            onClick={() => setRole("doctor")}
          >
            Doctor
          </button>
        </div>

        <form onSubmit={handleFinalSignup} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Full Name"
            style={styles.input}
            required
            onChange={(e) =>
              setFormData({ ...formData, fullName: e.target.value })
            }
          />
          <input
            type="text"
            placeholder={
              role === "doctor"
                ? "Specialization (e.g. Dentist)"
                : "Phone Number"
            }
            style={styles.input}
            required
            onChange={(e) =>
              setFormData({ ...formData, extraInfo: e.target.value })
            }
          />

          {/* THE UPDATED SIGNUP BUTTON */}
          <button type="submit" style={styles.signupBtn}>
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8fafc",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    width: "400px",
    textAlign: "center",
  },
  progressHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "25px",
  },
  stepDone: { fontSize: "12px", color: "#00bfa5", fontWeight: "bold" },
  stepLine: { width: "30px", height: "2px", background: "#00bfa5" },
  stepActive: { fontSize: "12px", color: "#28328c", fontWeight: "bold" },
  title: { color: "#1e293b", fontSize: "24px", marginBottom: "8px" },
  sub: { color: "#64748b", fontSize: "14px", marginBottom: "30px" },
  roleToggle: {
    display: "flex",
    background: "#f1f5f9",
    padding: "5px",
    borderRadius: "12px",
    marginBottom: "20px",
  },
  activeTab: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#28328c",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  inactiveTab: {
    flex: 1,
    padding: "12px",
    border: "none",
    background: "transparent",
    color: "#64748b",
    cursor: "pointer",
  },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "15px",
    outline: "none",
  },
  signupBtn: {
    padding: "14px",
    background: "#00bfa5",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
    boxShadow: "0 4px 12px rgba(0, 191, 165, 0.2)",
  },
};

export default Signup;
