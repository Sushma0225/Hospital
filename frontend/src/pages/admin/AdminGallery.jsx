import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminCommon.css"; // make sure theme CSS is loaded

function AdminGallery() {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    try {
      const res = await API.get("/gallery");
      setImages(res.data);
    } catch (err) {
      console.error("Fetch gallery failed:", err);
    }
    setLoading(false);
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image to upload.");

    const formData = new FormData();
    formData.append("image", file);

    try {
      await API.post("/gallery", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      fetchImages();
      alert("Image uploaded successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    try {
      await API.delete(`/gallery/${id}`);
      fetchImages();
      alert("Image deleted successfully!");
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed!");
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Gallery</h2>

      {/* Upload Form */}
      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input type="file" accept="image/*" onChange={handleFileChange} required />
        <button type="submit">{loading ? "Uploading..." : "Upload Image"}</button>
      </form>

      {/* Gallery Grid */}
      <div className="admin-gallery-grid" style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
        {loading && <p>Loading images...</p>}
        {!loading && images.length === 0 && <p>No images uploaded yet.</p>}

        {images.map((img) => (
          <div key={img._id} className="admin-gallery-item" style={{ position: "relative" }}>
            <img
              src={img.image}
              alt="Gallery"
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
                border: "1px solid #ffc0dd",
              }}
            />
            <button
              className="delete-btn"
              onClick={() => handleDelete(img._id)}
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                padding: "4px 8px",
                fontSize: "12px",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminGallery;
