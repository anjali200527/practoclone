import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Medicines = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "All",
    "Fever",
    "Pain Relief",
    "Diabetes",
    "Vitamin",
    "Skin Care",
  ];

  const medicineList = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      type: "Fever & Pain",
      price: 35,
      img: "💊",
      brand: "Dolo",
    },
    {
      id: 2,
      name: "Vicks Action 500",
      type: "Cold & Flu",
      price: 45,
      img: "🥤",
      brand: "Vicks",
    },
    {
      id: 3,
      name: "Metformin",
      type: "Diabetes",
      price: 120,
      img: "💊",
      brand: "Glycomet",
    },
    {
      id: 4,
      name: "Cetirizine",
      type: "Allergy",
      price: 25,
      img: "💊",
      brand: "Okacet",
    },
    {
      id: 5,
      name: "Vitamin C",
      type: "Vitamin",
      price: 80,
      img: "🍊",
      brand: "Limcee",
    },
    {
      id: 6,
      name: "Moisturizing Cream",
      type: "Skin Care",
      price: 250,
      img: "🧴",
      brand: "Nivea",
    },
  ];

  const filteredMeds = medicineList.filter((med) =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ← Dashboard
        </button>
        <h1 style={styles.title}>Online Pharmacy</h1>
      </header>

      {/* Search & Categories */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search for medicines, health products..."
          style={styles.searchBar}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div style={styles.categoryWrap}>
          {categories.map((cat) => (
            <span key={cat} style={styles.catTag}>
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div style={styles.grid}>
        {filteredMeds.map((med) => (
          <div key={med.id} style={styles.card}>
            <div style={styles.imgBox}>{med.img}</div>
            <div style={styles.info}>
              <p style={styles.brand}>{med.brand}</p>
              <h3 style={styles.medName}>{med.name}</h3>
              <p style={styles.price}>₹{med.price}</p>
              <button
                style={styles.addBtn}
                onClick={() => alert(`${med.name} added to cart!`)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: "100vh", backgroundColor: "#f4f7f6", padding: "20px 8%" },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "30px",
  },
  backBtn: {
    padding: "8px 15px",
    border: "none",
    backgroundColor: "#28328c",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
  title: { fontSize: "1.8rem", color: "#28328c", margin: 0 },
  searchSection: { marginBottom: "40px" },
  searchBar: {
    width: "100%",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "1rem",
    outline: "none",
  },
  categoryWrap: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    flexWrap: "wrap",
  },
  catTag: {
    padding: "6px 15px",
    backgroundColor: "#fff",
    border: "1px solid #28328c",
    borderRadius: "20px",
    fontSize: "0.85rem",
    cursor: "pointer",
    color: "#28328c",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    padding: "20px",
    textAlign: "center",
  },
  imgBox: {
    fontSize: "3rem",
    marginBottom: "15px",
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
  },
  brand: {
    fontSize: "0.75rem",
    color: "#999",
    textTransform: "uppercase",
    margin: 0,
  },
  medName: { fontSize: "1rem", margin: "5px 0", color: "#333" },
  price: { fontSize: "1.1rem", fontWeight: "bold", color: "#00bfa5" },
  addBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "10px",
    backgroundColor: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Medicines;
