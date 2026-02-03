import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const doctorName = localStorage.getItem("userName") || "dg";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // Mock Data for the Middle Content
  const stats = [
    { label: "Total Appointments", value: "42", icon: "📅", color: "#eef2ff" },
    { label: "New Patients", value: "12", icon: "👤", color: "#f0fdf4" },
    { label: "Pending Requests", value: "5", icon: "⏳", color: "#fff7ed" },
    {
      label: "Consultation Hours",
      value: "120h",
      icon: "⏱️",
      color: "#f5f3ff",
    },
  ];

  const appointments = [
    {
      id: "P-101",
      name: "John Doe",
      time: "10:00 AM",
      status: "Confirmed",
      type: "Video",
    },
    {
      id: "P-102",
      name: "Sarah Smith",
      time: "11:30 AM",
      status: "Pending",
      type: "In-Person",
    },
    {
      id: "P-103",
      name: "Mike Ross",
      time: "01:00 PM",
      status: "Confirmed",
      type: "Video",
    },
  ];

  return (
    <div style={styles.container}>
      {/* 1. SIDEBAR */}
      <aside
        style={{
          ...styles.sidebar,
          width: isSidebarOpen ? "260px" : "0px",
          padding: isSidebarOpen ? "30px 20px" : "30px 0px",
        }}
      >
        {isSidebarOpen && (
          <>
            <div style={styles.logo}>
              Practo<span style={{ color: "#00bfa5" }}>Clone</span>
            </div>
            <div style={styles.menu}>
              <div style={styles.menuItemActive}>📊 Overview</div>
              <div style={styles.menuItem}>📅 Appointments</div>
              <div style={styles.menuItem}>👥 My Patients</div>
              <div style={styles.menuItem}>💬 Messages</div>
            </div>
            <button style={styles.sidebarLogout} onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </aside>

      {/* 2. MAIN AREA */}
      <div
        style={{
          ...styles.mainWrapper,
          marginLeft: isSidebarOpen ? "260px" : "0px",
        }}
      >
        {/* NAVBAR */}
        <nav style={styles.topNav}>
          <button
            style={styles.hamburger}
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            ☰
          </button>
          <div style={styles.navBrand}>Doctor Portal</div>
          <div style={styles.profileSection}>
            <span style={styles.navName}>Hi, {doctorName}</span>
            <button style={styles.navLogout} onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>

        {/* MIDDLE CONTENT */}
        <main style={styles.mainContent}>
          <h2 style={styles.welcomeText}>Dashboard Overview</h2>

          {/* Stats Grid */}
          <div style={styles.statsGrid}>
            {stats.map((stat, i) => (
              <div
                key={i}
                style={{ ...styles.statCard, backgroundColor: stat.color }}
              >
                <span style={styles.statIcon}>{stat.icon}</span>
                <div>
                  <p style={styles.statLabel}>{stat.label}</p>
                  <h3 style={styles.statValue}>{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Appointment Table Section */}
          <div style={styles.tableCard}>
            <div style={styles.tableHeader}>
              <h3>Today's Schedule</h3>
              <button style={styles.viewAllBtn}>View Full Calendar</button>
            </div>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Patient ID</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Time</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr key={app.id} style={styles.tr}>
                    <td style={styles.td}>{app.id}</td>
                    <td style={styles.td}>
                      <strong>{app.name}</strong>
                    </td>
                    <td style={styles.td}>{app.time}</td>
                    <td style={styles.td}>{app.type}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.statusBadge,
                          backgroundColor:
                            app.status === "Confirmed" ? "#dcfce7" : "#fef9c3",
                          color:
                            app.status === "Confirmed" ? "#15803d" : "#854d0e",
                        }}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>

        {/* ONLY ONE FOOTER (This assumes you want the footer in the dashboard) */}
        <footer style={styles.footerFix}>
          <p>© 2026 PractoClone. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f8fafc",
    overflow: "hidden",
  },
  sidebar: {
    backgroundColor: "#1a1f4d",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    height: "100vh",
    transition: "all 0.3s ease",
    zIndex: 1000,
    overflow: "hidden",
  },
  logo: { fontSize: "1.5rem", fontWeight: "bold", marginBottom: "40px" },
  menu: { flex: 1 },
  menuItem: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "8px",
    cursor: "pointer",
    opacity: 0.7,
  },
  menuItemActive: {
    padding: "12px 15px",
    borderRadius: "8px",
    marginBottom: "8px",
    backgroundColor: "rgba(255,255,255,0.1)",
    fontWeight: "bold",
  },
  sidebarLogout: {
    padding: "12px",
    background: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  mainWrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
    height: "100vh",
    overflowY: "auto",
  },
  topNav: {
    height: "70px",
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    padding: "0 30px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 900,
  },
  hamburger: {
    fontSize: "1.8rem",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#1a1f4d",
    marginRight: "20px",
  },
  navBrand: { fontWeight: "bold", fontSize: "1.1rem", flex: 1 },
  profileSection: { display: "flex", alignItems: "center", gap: "15px" },
  navName: { color: "#28328c", fontWeight: "bold" },
  navLogout: {
    padding: "6px 12px",
    backgroundColor: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  mainContent: { padding: "30px", flex: 1 },
  welcomeText: { marginBottom: "25px", color: "#1e293b" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },
  statCard: {
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  statIcon: { fontSize: "2rem" },
  statLabel: { margin: 0, fontSize: "0.85rem", color: "#64748b" },
  statValue: { margin: 0, fontSize: "1.5rem", color: "#1e293b" },

  tableCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
  },
  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  viewAllBtn: {
    background: "none",
    border: "none",
    color: "#00bfa5",
    fontWeight: "bold",
    cursor: "pointer",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #f1f5f9",
    color: "#64748b",
    fontSize: "0.9rem",
  },
  td: {
    padding: "15px 12px",
    borderBottom: "1px solid #f1f5f9",
    fontSize: "0.95rem",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "bold",
  },

  footerFix: {
    textAlign: "center",
    padding: "20px",
    color: "#94a3b8",
    fontSize: "0.9rem",
    borderTop: "1px solid #e2e8f0",
    backgroundColor: "#fff",
  },
};

export default DoctorDashboard;
