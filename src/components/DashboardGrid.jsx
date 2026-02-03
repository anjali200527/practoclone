import { useNavigate } from "react-router-dom";
import Footer from "./Footer"; // Make sure the path to your Footer file is correct

function DashboardGrid() {
  const navigate = useNavigate();

  const gridItems = [
    { title: "Doctors", path: "/doctors" },
    { title: "Appointments", path: "/my-appointments" },
    { title: "Reports", path: "/reports" },
    { title: "Medicines", path: "/order-medicine" },
    { title: "Support", path: "/support" },
    { title: "Profile", path: "/profile" },
  ];

  return (
    /* 1. Main Wrapper to handle Footer positioning */
    <div style={styles.pageWrapper}>
      /* 2. Content area that grows to fill space */
      <div style={styles.contentArea}>
        <div style={styles.gridContainer}>
          {gridItems.map((item, index) => (
            <div
              key={index}
              style={styles.gridButton}
              onClick={() => navigate(item.path)}
            >
              {item.title}
            </div>
          ))}
        </div>
      </div>
      /* 3. Reusable Footer Component */
      <Footer />
    </div>
  );
}

const styles = {
  // Flex container to push footer to bottom
  pageWrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh", // Full screen height
    backgroundColor: "#f8f9fa",
  },
  contentArea: {
    flex: 1, // This pushes the footer down
    padding: "40px 20px",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  gridButton: {
    background: "#1e88e5",
    color: "white",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    fontSize: "1.2rem",
    fontWeight: "500",
    transition: "0.3s",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
};

export default DashboardGrid;
