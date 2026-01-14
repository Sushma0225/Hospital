import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [contactInfo, setContactInfo] = useState({});
  const [mapLoaded, setMapLoaded] = useState(false);

  // Fetch contact info
  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const res = await API.get("/home");
        setContactInfo(res.data);
      } catch (err) {
        console.error("Failed to fetch contact info:", err);
      }
    };
    fetchContactInfo();
  }, []);

  // Scroll-triggered animations
  useEffect(() => {
    const elements = document.querySelectorAll(".card, .contact-form-column, .map-column");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const directions = ["animate-left", "animate-right", "animate-top", "animate-bottom"];
            const dir = directions[Math.floor(Math.random() * directions.length)];
            entry.target.classList.add("in-view", dir);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach(el => observer.observe(el));
    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      await API.post("/contacts", formData);
      setSuccessMsg("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setErrorMsg("Failed to send message. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="hero-text">
          <h1>Contact Us</h1>
          <p>We are here to assist you 24/7. Reach out anytime.</p>
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="section contact-info">
        <h2>Get in Touch</h2>
        <div className="info-cards">
          <div className="card">
            <h4>Address</h4>
            <p>{contactInfo.address || "N/A"}</p>
          </div>
          <div className="card">
            <h4>Phone</h4>
            <p>{contactInfo.phone || "N/A"}</p>
          </div>
          <div className="card">
            <h4>Email</h4>
            <p>{contactInfo.email || "N/A"}</p>
          </div>
        </div>
      </div>

      {/* Contact Form & Map Section */}
      <div className="section contact-map-row">
        {/* Form */}
        <div className="contact-form-column">
          <h2>Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              rows="6"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
          {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
        </div>

        {/* Map */}
        <div className="map-column">
          <h2>Find Us Here</h2>
          <div className="map-container">
            {!mapLoaded && <p>Loading map...</p>}

            {contactInfo.mapEmbed ? (
              <iframe
                src={contactInfo.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Location"
                onLoad={() => setMapLoaded(true)}
              />
            ) : (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d225002.64399824632!2d81.56432949081714!3d28.217449042650614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39986510239b6e5d%3A0x91c6439c29287732!2sKohalpur!5e0!3m2!1sen!2snp!4v1768292754430!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location"
                onLoad={() => setMapLoaded(true)}
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
