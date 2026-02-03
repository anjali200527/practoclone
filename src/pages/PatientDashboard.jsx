import React from "react";
import { useNavigate } from "react-router-dom";

// REMOVED: import Footer from "../components/Footer";

const PatientDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const actions = [
    {
      title: "Find Doctors",
      desc: "Book confirmed appointments",
      icon: "👨‍⚕️",
      color: "#eef2ff",
      path: "/find-doctors",
    },
    {
      title: "Video Consult",
      desc: "Connect within 60 seconds",
      icon: "📹",
      color: "#fff7ed",
      path: "/video-consult",
    },
    {
      title: "Medicines",
      desc: "Essentials at your doorstep",
      icon: "💊",
      color: "#f0fdf4",
      path: "/medicines",
    },
    {
      title: "Lab Tests",
      desc: "Sample pickup from home",
      icon: "🔬",
      color: "#fdf2f8",
      path: "/lab-tests",
    },
    {
      title: "Health Vault",
      desc: "Securely store medical records",
      icon: "🔐",
      color: "#e0f2fe",
      path: "/health-vault",
    },
    {
      title: "Health Feed",
      desc: "Daily tips for a better life",
      icon: "📰",
      color: "#fef3c7",
      path: "/health-feed",
    },
  ];

  return (
    <div style={styles.dashboardContainer}>
      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarLogo} onClick={() => navigate("/")}>
          Practo<span style={{ color: "#00bfa5" }}>Clone</span>
        </div>
        <div style={styles.sidebarMenu}>
          <div style={styles.menuItemActive}>🏠 Dashboard</div>
          <div
            style={styles.menuItem}
            onClick={() => navigate("/my-appointments")}
          >
            📅 Appointments
          </div>
          <div style={styles.menuItem} onClick={() => navigate("/profile")}>
            👤 My Profile
          </div>
        </div>
        <button style={styles.sidebarLogout} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* MAIN AREA */}
      <div style={styles.mainWrapper}>
        <main style={styles.mainArea}>
          <div style={styles.welcomeHeader}>
            <h1 style={styles.greetingText}>
              Hello, <span style={{ color: "#28328c" }}>{userName}</span>! 👋
            </h1>
            <p style={styles.subText}>What are you looking for today?</p>
          </div>

          <div style={styles.gridContainer}>
            {actions.map((action, index) => (
              <div
                key={index}
                style={{ ...styles.actionCard, backgroundColor: action.color }}
                onClick={() => navigate(action.path)}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <span style={styles.actionIcon}>{action.icon}</span>
                <h3 style={styles.actionTitle}>{action.title}</h3>
                <p style={styles.actionDesc}>{action.desc}</p>
              </div>
            ))}
          </div>
        </main>

        {/* REMOVED: <Footer /> here because ProtectedRoute already provides it */}
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f9fafb",
    overflow: "hidden",
  },
  sidebar: {
    width: "260px",
    backgroundColor: "#1a1f4d",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "30px 20px",
    zIndex: 10,
  },
  sidebarLogo: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    marginBottom: "50px",
    cursor: "pointer",
  },
  sidebarMenu: { flex: 1 },
  menuItem: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "10px",
    cursor: "pointer",
    opacity: 0.7,
    transition: "0.3s",
  },
  menuItemActive: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "10px",
    backgroundColor: "rgba(255,255,255,0.1)",
    fontWeight: "bold",
  },
  sidebarLogout: {
    padding: "12px",
    backgroundColor: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  mainWrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  },
  mainArea: {
    flex: 1,
    padding: "40px",
    minHeight: "min-content",
  },
  welcomeHeader: { marginBottom: "40px" },
  greetingText: {
    fontSize: "2.2rem",
    margin: 0,
    fontWeight: "800",
    color: "#333",
  },
  subText: { fontSize: "1.1rem", color: "#666", marginTop: "5px" },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
    width: "100%",
    paddingBottom: "40px",
  },
  actionCard: {
    padding: "30px",
    borderRadius: "20px",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    border: "1px solid rgba(0,0,0,0.03)",
    boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
  },
  actionIcon: { fontSize: "2.8rem", display: "block", marginBottom: "20px" },
  actionTitle: {
    margin: "0 0 10px",
    fontSize: "1.25rem",
    color: "#333",
    fontWeight: "600",
  },
  actionDesc: { margin: 0, fontSize: "0.95rem", color: "#666" },
};

export default PatientDashboard;
