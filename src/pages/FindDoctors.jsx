import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FindDoctors = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  // Doctors Database (Sample Data)
  const doctorsList = [
    {
      id: 1,
      name: "Dr. Sathish Kumar",
      spec: "Cardiologist",
      exp: "12 Years",
      fee: 500,
      location: "Hyderabad",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Dr. Ananya Rao",
      spec: "Dermatologist",
      exp: "8 Years",
      fee: 400,
      location: "Bangalore",
      rating: 4.5,
    },
    {
      id: 3,
      name: "Dr. Vikram Sethi",
      spec: "Neurologist",
      exp: "15 Years",
      fee: 800,
      location: "Delhi",
      rating: 4.9,
    },
    {
      id: 4,
      name: "Dr. Sneha Reddy",
      spec: "Gynecologist",
      exp: "10 Years",
      fee: 600,
      location: "Chennai",
      rating: 4.7,
    },
    {
      id: 5,
      name: "Dr. Abdul Khan",
      spec: "Dentist",
      exp: "6 Years",
      fee: 300,
      location: "Mumbai",
      rating: 4.2,
    },
    {
      id: 6,
      name: "Dr. Meera Iyer",
      spec: "Pediatrician",
      exp: "9 Years",
      fee: 450,
      location: "Pune",
      rating: 4.6,
    },
  ];

  // Search filter logic
  const filteredDoctors = doctorsList.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.spec.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div style={styles.container}>
      {/* Top Bar */}
      <header style={styles.header}>
        <button
          onClick={() => navigate("/patient-dashboard")}
          style={styles.backBtn}
        >
          ← Back
        </button>
        <h2 style={styles.title}>Find Your Specialist</h2>
      </header>

      {/* Search Bar */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search by Doctor Name or Speciality (e.g. Dentist)..."
          style={styles.searchBar}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Doctors Cards List */}
      <div style={styles.listContainer}>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div key={doc.id} style={styles.card}>
              <div style={styles.doctorInfo}>
                <div style={styles.avatar}>{doc.name[4]}</div>
                <div>
                  <h3 style={styles.docName}>{doc.name}</h3>
                  <p style={styles.specText}>
                    {doc.spec} | {doc.exp} exp
                  </p>
                  <p style={styles.locText}>📍 {doc.location}</p>
                  <p style={styles.rating}>⭐ {doc.rating} Rating</p>
                </div>
              </div>

              <div style={styles.bookingAction}>
                <p style={styles.feeText}>
                  Consultation Fee: <b>₹{doc.fee}</b>
                </p>
                <button
                  style={styles.bookBtn}
                  onClick={() => navigate(`/book/${doc.id}`)}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#888" }}>
            No doctors found matching your search.
          </p>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px 5%",
    backgroundColor: "#f0f2f5",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },
  backBtn: {
    padding: "8px 15px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  title: { margin: 0, color: "#28328c" },
  searchSection: { marginBottom: "30px" },
  searchBar: {
    width: "100%",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },
  listContainer: { display: "flex", flexDirection: "column", gap: "20px" },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    border: "1px solid #eee",
    flexWrap: "wrap",
  },
  doctorInfo: { display: "flex", gap: "20px", alignItems: "center" },
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#eef2ff",
    color: "#28328c",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  docName: { margin: "0 0 5px", color: "#333" },
  specText: { margin: 0, color: "#666", fontSize: "0.9rem" },
  locText: { margin: "5px 0", color: "#888", fontSize: "0.85rem" },
  rating: {
    margin: 0,
    color: "#ffa500",
    fontWeight: "bold",
    fontSize: "0.9rem",
  },
  bookingAction: { textAlign: "right" },
  feeText: { marginBottom: "10px", fontSize: "1rem" },
  bookBtn: {
    padding: "10px 20px",
    backgroundColor: "#00bfa5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default FindDoctors;
