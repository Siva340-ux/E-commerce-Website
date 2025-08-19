// src/Components/Hero.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const heroSlides = [
  {
    id: 1,
    title: "Discover the Latest Trends",
    subtitle: "Upgrade your wardrobe with our exclusive collection.",
    image:
      "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: 2,
    title: "Stylish & Unique Fashion",
    subtitle: "Find pieces that make you stand out from the crowd.",
    image:
      "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: 3,
    title: "Comfort Meets Style",
    subtitle: "Shop our latest collection of comfortable outfits.",
    image:
      "https://images.pexels.com/photos/2983463/pexels-photo-2983463.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const handleShopNow = () => {
    navigate("/shop");
  };

  return (
    <div
      className="hero-container"
      style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
    >
      <div className="hero-overlay">
        <h1>{heroSlides[currentSlide].title}</h1>
        <p>{heroSlides[currentSlide].subtitle}</p>
        <button onClick={handleShopNow}>Shop Now</button>
      </div>
    </div>
  );
}
