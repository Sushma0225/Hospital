import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Gallery.css";

function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  // Fetch gallery images from backend
  const fetchGallery = async () => {
    try {
      const res = await API.get("/gallery");
      setImages(res.data);
    } catch (err) {
      console.error("Fetch gallery error:", err.response?.data || err);
    }
    setLoading(false);
  };

  return (
    <div className="gallery-page">
      
      {/* Hero section */}
      <div className="gallery-hero">
        <div className="hero-text">
          <h1>Our Hospital Gallery</h1>
          <p>Explore our facilities and environment.</p>
        </div>
      </div>

      {/* Gallery grid */}
      <div className="gallery-section">
        {loading && <p className="gallery-loading">Loading images...</p>}
        {!loading && images.length === 0 && <p className="gallery-empty">No images available.</p>}

        <div className="gallery-grid">
          {images.map((img) => (
            <div className="gallery-item" key={img._id}>
              <img src={img.image} alt="Hospital Gallery" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
