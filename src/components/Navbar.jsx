import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const Home = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  // These variables control what buttons show up
  const isAuthenticated = localStorage.getItem("userToken");
  const userName = localStorage.getItem("userName");
  const isProfileComplete = localStorage.getItem("profileCompleted") === "true";

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload(); // Refresh to update navbar state
  };

  return (
    <div style={styles.pageWrapper}>
      {/* 1. FIXED NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.logo} onClick={() => navigate("/")}>
          Practo<span style={{ color: "#00bfa5" }}>Clone</span>
        </div>

        <div style={styles.navLinks}>
          {!isAuthenticated ? (
            // User is NOT logged in: Show Login & Signup
            <>
              <button
                style={styles.loginBtn}
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                style={styles.signupBtn}
                onClick={() => navigate("/signup")}
              >
                Signup
              </button>
            </>
          ) : !isProfileComplete ? (
            // User is Logged in BUT profile NOT done: Show Complete Profile Link
            <>
              <span style={styles.pendingText}>
                Complete your profile to continue
              </span>
              <button
                style={styles.signupBtn}
                onClick={() => navigate("/signup")}
              >
                Finish Signup
              </button>
              <button style={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            // User is fully Logged in and Profile is done: Show Greeting
            <div style={styles.userSection}>
              <span style={styles.greeting}>
                Hi, <strong>{userName}</strong>
              </span>
              <button style={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* ... (Hero and Doctors sections remain the same) ... */}

      <Footer />
    </div>
  );
};

const styles = {
  pageWrapper: {
    width: "100vw",
    overflowX: "hidden",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 5%",
    backgroundColor: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#28328c",
    cursor: "pointer",
  },
  navLinks: { display: "flex", alignItems: "center", gap: "15px" },
  loginBtn: {
    padding: "8px 20px",
    border: "1px solid #28328c",
    borderRadius: "5px",
    background: "none",
    color: "#28328c",
    fontWeight: "bold",
    cursor: "pointer",
  },
  signupBtn: {
    padding: "8px 20px",
    border: "none",
    borderRadius: "5px",
    background: "#28328c",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  logoutBtn: {
    padding: "8px 15px",
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  greeting: { color: "#28328c", marginRight: "10px" },
  pendingText: { fontSize: "14px", color: "#666", marginRight: "10px" },
};

export default Home;
