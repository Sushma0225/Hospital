import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Departments.css";

function Departments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/departments")
      .then(res => setDepartments(res.data))
      .catch(err => console.log(err));
  }, []);

  // Scroll animation effect
  useEffect(() => {
    const cards = document.querySelectorAll(".department-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Add a random left or right animation for variety
            const dir = Math.random() > 0.5 ? "animate-left" : "animate-right";
            entry.target.classList.add("in-view", dir);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach(card => observer.observe(card));

    return () => {
      cards.forEach(card => observer.unobserve(card));
    };
  }, [departments]);

  return (
    <div className="departments-page">

      {/* Hero Section */}
      <div className="departments-hero">
        <div className="hero-text">
          <h1>Our Departments</h1>
          <p>Comprehensive healthcare services under one roof</p>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="section departments-section">
        <h2>Medical Departments</h2>

        <div className="departments-grid">
          {departments.map((dept) => (
            <div className="department-card" key={dept._id}>
              <img src={dept.image} alt={dept.name} />
              <h3>{dept.name}</h3>
              <p>{dept.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Departments;
