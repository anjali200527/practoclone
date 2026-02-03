import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Step 1: Set the basic Auth Token
    localStorage.setItem("userToken", "active_session");
    localStorage.setItem("userName", email.split("@")[0]);

    // Step 2: Direct to Signup/Role Selection Page
    navigate("/signup");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}> Sign In</h2>
        <p style={styles.sub}>Enter your credentials to continue</p>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email Address"
            style={styles.input}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            required
          />
          <button type="submit" style={styles.btn}>
            Continue to Role Selection
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    width: "380px",
    textAlign: "center",
  },
  title: { color: "#1a1f4d", margin: "0 0 10px 0" },
  sub: { color: "#666", fontSize: "14px", marginBottom: "25px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none",
  },
  btn: {
    padding: "12px",
    background: "#28328c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Login;
