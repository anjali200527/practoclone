import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";// Import the component we discussed earlier

const Home = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const isAuthenticated = localStorage.getItem("userToken");
  const isProfileComplete = localStorage.getItem("profileCompleted") === "true";
  const userName = localStorage.getItem("userName");

  const handleProtectedAction = (path) => {
    if (isAuthenticated && isProfileComplete) {
      navigate(path);
    } else if (isAuthenticated && !isProfileComplete) {
      alert("Please complete your profile (Sign Up) first!");
      navigate("/signup");
    } else {
      alert("Please login to access this service!");
      navigate("/login");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const slides = [
    {
      img: "https://images.pexels.com/photos/263473/pexels-photo-263473.jpeg?auto=compress&cs=tinysrgb&w=1600",
      title: "Medical Consultation",
      sub: "Connecting you with the best specialists online.",
    },
    {
      img: "https://images.pexels.com/photos/2324837/pexels-photo-2324837.jpeg?auto=compress&cs=tinysrgb&w=1600",
      title: "Your Health, Our Priority",
      sub: "Find expert doctors and book appointments instantly.",
    },
  ];

  const topDoctors = [
    {
      name: "Dr. Sathish Kumar",
      spec: "Cardiologist",
      exp: "12 Years",
      img: "https://t4.ftcdn.net/jpg/02/60/04/09/360_F_260040900_o7K6s339Y4SH29S1px3Ssh8bcEicTTVX.jpg",
    },
    {
      name: "Dr. Ananya Rao",
      spec: "Dermatologist",
      exp: "8 Years",
      img: "https://img.freepik.com/free-photo/doctor-with-stethoscope-hospital_23-2148329627.jpg",
    },
    {
      name: "Dr. Rakesh Varma",
      spec: "General Physician",
      exp: "15 Years",
      img: "https://t3.ftcdn.net/jpg/01/30/45/51/360_F_130455109_7pAt9ctS7YAnpY7YvB0vJgX9m9nF8M9N.jpg",
    },
    {
      name: "Dr. Kavita Reddy",
      spec: "Pediatrician",
      exp: "10 Years",
      img: "https://img.freepik.com/free-photo/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-folded-arms-isolated-white-background_141793-58762.jpg",
    },
    {
      name: "Dr. Sameer Khan",
      spec: "Psychiatrist",
      exp: "9 Years",
      img: "https://t4.ftcdn.net/jpg/03/20/52/31/360_F_320523164_L7aRoD6upwg9RRYqUe9JNo9YKOpc5X3O.jpg",
    },
    {
      name: "Dr. Sneha Lata",
      spec: "Gynecologist",
      exp: "11 Years",
      img: "https://img.freepik.com/free-photo/portrait-smiling-female-doctor_23-2148139472.jpg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((prev) => (prev + 1) % slides.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div style={styles.pageWrapper}>
      <nav style={styles.navbar}>
        <div style={styles.logoContainer} onClick={() => navigate("/")}>
          <div style={styles.logoIcon}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <h2 style={styles.logoText}>
            Practo<span style={{ color: "#00bfa5" }}>Clone</span>
          </h2>
        </div>

        <div style={styles.navLinks}>
          {isAuthenticated && isProfileComplete ? (
            <div style={styles.userSection}>
              <span style={styles.userName}>Hi, {userName}</span>
              <button style={styles.logoutBtn} onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "12px" }}>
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
                Sign Up
              </button>
            </div>
          )}
        </div>
      </nav>

      <div style={styles.heroWrapper}>
        <div
          style={{
            ...styles.slide,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${slides[current].img})`,
          }}
        >
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>{slides[current].title}</h1>
            <p style={styles.heroSub}>{slides[current].sub}</p>
            <button
              style={styles.ctaBtn}
              onClick={() => handleProtectedAction("/find-doctors")}
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Consult Top Doctors</h2>
          <p style={styles.sectionSub}>Trusted specialists available for you</p>
        </div>
        <div style={styles.doctorGrid}>
          {topDoctors.map((doc, index) => (
            <div
              key={index}
              style={styles.docCard}
              onClick={() => handleProtectedAction("/find-doctors")}
            >
              <div style={styles.docImgCircle}>
                <img src={doc.img} alt={doc.name} style={styles.docImg} />
              </div>
              <h4 style={styles.docName}>{doc.name}</h4>
              <p style={styles.docSpec}>{doc.spec}</p>
              <div style={styles.docTag}>CONSULT NOW</div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER ADDED HERE */}
      <Footer />
    </div>
  );
};

const styles = {
  pageWrapper: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    overflowX: "hidden",
  },
  // ... Keep all other styles from the previous Home code ...
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 8%",
    backgroundColor: "#fff",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    boxSizing: "border-box",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },
  logoIcon: {
    width: "35px",
    height: "35px",
    background: "#28328c",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: "1.4rem",
    color: "#28328c",
    fontWeight: "bold",
    margin: 0,
  },
  navLinks: { display: "flex", gap: "15px" },
  loginBtn: {
    padding: "10px 22px",
    border: "2px solid #28328c",
    background: "none",
    color: "#28328c",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  signupBtn: {
    padding: "10px 22px",
    border: "none",
    background: "#28328c",
    color: "#fff",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  userSection: { display: "flex", alignItems: "center", gap: "15px" },
  userName: { fontWeight: "bold", color: "#28328c" },
  logoutBtn: {
    padding: "8px 15px",
    background: "#ff4757",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  heroWrapper: { width: "100%", height: "550px", marginTop: "65px" },
  slide: {
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "0.5s ease-in-out",
  },
  heroContent: {
    textAlign: "center",
    color: "#fff",
    maxWidth: "800px",
    padding: "0 20px",
  },
  heroTitle: { fontSize: "3.5rem", fontWeight: "800", marginBottom: "15px" },
  heroSub: { fontSize: "1.4rem", marginBottom: "30px", opacity: 0.9 },
  ctaBtn: {
    padding: "16px 40px",
    background: "#00bfa5",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(0, 191, 165, 0.3)",
  },
  section: { padding: "80px 8%", backgroundColor: "#f9faff", flex: 1 }, // Added flex: 1 to push footer down
  sectionHeader: { textAlign: "center", marginBottom: "50px" },
  sectionTitle: { fontSize: "2.2rem", color: "#1a1f4d", fontWeight: "bold" },
  sectionSub: { color: "#666", fontSize: "1.1rem" },
  doctorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  },
  docCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.03)",
    cursor: "pointer",
    transition: "0.3s",
  },
  docImgCircle: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    overflow: "hidden",
    margin: "0 auto 15px",
    border: "3px solid #eef2ff",
  },
  docImg: { width: "100%", height: "100%", objectFit: "cover" },
  docName: { fontSize: "1rem", color: "#333", marginBottom: "5px" },
  docSpec: { color: "#00bfa5", fontSize: "0.9rem", fontWeight: "600" },
  docTag: {
    marginTop: "15px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    color: "#28328c",
    letterSpacing: "1px",
  },
};

export default Home;
