import React from "react";
import { useNavigate } from "react-router-dom";

const HealthFeed = () => {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "40px" }}>
      <button
        onClick={() => navigate(-1)}
        style={{ padding: "8px 15px", cursor: "pointer" }}
      >
        ← Back
      </button>
      <h1 style={{ color: "#28328c", textAlign: "center" }}>📰 Health Feed</h1>
      <div style={{ marginTop: "30px" }}>
        <div
          style={{
            padding: "20px",
            backgroundColor: "#fff",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            marginBottom: "15px",
          }}
        >
          <h3>Daily Yoga for Flexibility</h3>
          <p>
            Practicing yoga for 20 minutes a day can significantly improve your
            posture...
          </p>
        </div>
        <div
          style={{
            padding: "20px",
            backgroundColor: "#fff",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Nutrition: Myths vs Facts</h3>
          <p>
            Learn about the most common misconceptions regarding protein
            intake...
          </p>
        </div>
      </div>
    </div>
  );
};

export default HealthFeed;
