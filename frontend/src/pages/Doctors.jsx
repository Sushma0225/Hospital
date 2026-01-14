import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Scroll animation
  useEffect(() => {
    const cards = document.querySelectorAll(".doctor-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // choose random direction
            const directions = ["animate-left", "animate-right", "animate-top"];
            const dir = directions[Math.floor(Math.random() * directions.length)];
            entry.target.classList.add("in-view", dir);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    cards.forEach(card => observer.observe(card));

    return () => cards.forEach(card => observer.unobserve(card));
  }, [doctors]);

  return (
    <div className="doctor-page">
      {/* Hero Section */}
      <div className="doctor-hero">
        <div className="hero-text">
          <h1>Our Doctors</h1>
          <p>Meet our experienced and dedicated medical professionals</p>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="section doctors-section">
        <h2>Meet Our Specialists</h2>

        <div className="doctor-cards">
          {doctors.map((doc) => (
            <div className="doctor-card" key={doc._id}>
              {doc.image ? (
                <img src={doc.image} alt={doc.name} />
              ) : (
                <div className="placeholder">No image</div>
              )}

              <h3>{doc.name}</h3>
              <p className="speciality">{doc.speciality}</p>
              <p>{doc.experience}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Doctors;
