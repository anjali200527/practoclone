import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "./Footer"; // Import the footer component

const carouselImages = [
  "https://images.pexels.com/photos/8376318/pexels-photo-8376318.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/48603/pexels-photo-48603.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1200",
];

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length,
    );

  return (
    <div style={styles.pageWrapper}>
      {/* Hero Section */}
      <div style={styles.heroWrapper}>
        <button
          onClick={prevSlide}
          style={{ ...styles.arrowBtn, left: "20px" }}
        >
          <ChevronLeft size={24} />
        </button>

        <div style={styles.imageContainer}>
          {carouselImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="banner"
              style={{
                ...styles.bannerImg,
                opacity: index === currentIndex ? 1 : 0,
                zIndex: index === currentIndex ? 1 : 0,
              }}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          style={{ ...styles.arrowBtn, right: "20px" }}
        >
          <ChevronRight size={24} />
        </button>

        <div style={styles.dotGroup}>
          {carouselImages.map((_, i) => (
            <span
              key={i}
              style={{
                ...styles.dot,
                backgroundColor:
                  i === currentIndex ? "#00bfa5" : "rgba(255,255,255,0.5)",
                width: i === currentIndex ? "25px" : "10px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

const styles = {
  pageWrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh", // Ensures the footer stays at the bottom if content is short
  },
  heroWrapper: {
    width: "100%",
    height: "400px",
    position: "relative",
    overflow: "hidden",
  },
  imageContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  bannerImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    transition: "opacity 0.8s ease-in-out",
  },
  arrowBtn: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    zIndex: 10,
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  },
  dotGroup: {
    position: "absolute",
    bottom: "20px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    zIndex: 5,
  },
  dot: {
    height: "10px",
    borderRadius: "5px",
    transition: "all 0.3s ease",
  },
};

export default Hero;
