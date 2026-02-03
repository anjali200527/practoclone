import React from "react";
import { Instagram, Twitter, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Brand Section */}
        <div style={styles.section}>
          <h2 style={styles.logoText}>
            Practo<span style={{ color: "#00bfa5" }}>Clone</span>
          </h2>
          <p style={styles.description}>
            Connecting you with the best specialists. Your health is our top
            priority.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Services</h4>
          <ul style={styles.list}>
            <li style={styles.listItem}>Find Doctors</li>
            <li style={styles.listItem}>Medicines</li>
            <li style={styles.listItem}>Lab Tests</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Contact Us</h4>
          <div style={styles.contactItem}>
            <Mail size={16} color="#00bfa5" />{" "}
            <span>support@practoclone.com</span>
          </div>
          <div style={styles.contactItem}>
            <Phone size={16} color="#00bfa5" /> <span>+91 800-123-4567</span>
          </div>
          <div style={styles.socials}>
            <Instagram size={20} style={styles.icon} />
            <Twitter size={20} style={styles.icon} />
          </div>
        </div>
      </div>

      <div style={styles.bottomBar}>
        © 2026 PractoClone. All rights reserved.
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#28328c",
    color: "#fff",
    padding: "60px 8% 20px",
    marginTop: "auto", // Crucial: This pushes the footer to the bottom of flex containers
    width: "100%",
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  section: {
    flex: "1",
    minWidth: "200px",
  },
  logoText: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  description: {
    fontSize: "0.9rem",
    lineHeight: "1.6",
    opacity: "0.8",
  },
  heading: {
    fontSize: "1.1rem",
    marginBottom: "20px",
    color: "#00bfa5",
  },
  list: {
    listStyle: "none",
    padding: 0,
    fontSize: "0.9rem",
  },
  listItem: {
    marginBottom: "10px",
    cursor: "pointer",
    opacity: "0.8",
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "12px",
    fontSize: "0.9rem",
  },
  socials: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },
  icon: {
    cursor: "pointer",
    opacity: "0.8",
  },
  bottomBar: {
    textAlign: "center",
    marginTop: "40px",
    paddingTop: "20px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    fontSize: "0.8rem",
    opacity: "0.5",
  },
};

export default Footer;
