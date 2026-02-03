import React from "react";
import { useNavigate } from "react-router-dom";

const VideoConsult = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <button onClick={() => navigate(-1)} style={styles.backBtn}>
        ← Back
      </button>
      <h1 style={{ color: "#28328c" }}>📹 Video Consultation</h1>
      <p>Connect with top doctors within 60 seconds.</p>
      <div style={styles.videoBox}>
        <p>No active consultations at the moment.</p>
        <button style={styles.startBtn}>Start New Consultation</button>
      </div>
    </div>
  );
};

const styles = {
  backBtn: {
    padding: "8px 15px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    float: "left",
  },
  videoBox: {
    marginTop: "50px",
    padding: "60px",
    border: "2px solid #eee",
    borderRadius: "15px",
    backgroundColor: "#fff",
  },
  startBtn: {
    padding: "12px 25px",
    backgroundColor: "#00bfa5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

// Ee line chala mukhyam!
export default VideoConsult;
