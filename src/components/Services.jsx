import { useNavigate } from "react-router-dom";
import Footer from "./Footer"; // 1. Import your professional Footer component

function Services() {
  const navigate = useNavigate();

  const data = [
    { title: "Find Doctors", action: () => navigate("/doctors") },
    { title: "Book Appointment", action: () => navigate("/doctors") },
    { title: "Ask a Question", action: () => navigate("/ask-question") },
    { title: "Order Medicine", action: () => navigate("/order-medicine") },
    { title: "Health Checkup", action: () => navigate("/health-checkup") },
  ];

  return (
    <div style={styles.pageWrapper}>
      {/* Services Section */}
      <div style={styles.container}>
        {data.map((item, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.title}>{item.title}</h3>
            <button onClick={item.action} style={styles.btn}>
              Open
            </button>
          </div>
        ))}
      </div>

      {/* 2. Professional Footer Component */}
      <Footer />
    </div>
  );
}

const styles = {
  // Added a wrapper to stack Services and Footer vertically
  pageWrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "400px", // Adjust based on your needs
  },
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    padding: "30px 10px",
    flexWrap: "nowrap",
    overflowX: "auto",
    backgroundColor: "#fff",
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    minWidth: "160px",
    flex: "1",
    maxWidth: "200px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: "140px",
  },
  title: {
    fontSize: "1rem",
    color: "#333",
    fontWeight: "600",
    marginBottom: "10px",
  },
  btn: {
    padding: "8px 15px",
    border: "none",
    background: "#1e88e5",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    width: "100%",
  },
};

export default Services;
