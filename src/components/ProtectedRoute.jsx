import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Footer from "./Footer";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("userToken"); // Matches the token name we set in Login

  if (!isAuth) {
    return <Navigate replace to="/login" />;
  }

  // If we are using it as a wrapper in App.js (Route nesting), we use <Outlet />
  // If we are using it as a component wrapper, we use {children}
  return (
    <div style={styles.layout}>
      <div style={styles.content}>{children ? children : <Outlet />}</div>
      <Footer />
    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    width: "100%",
  },
  content: {
    flex: "1 0 auto",
    display: "flex",
    flexDirection: "column",
  },
};

export default ProtectedRoute;
