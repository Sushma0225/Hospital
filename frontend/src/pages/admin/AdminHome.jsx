import React, { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminHome() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(""); // preview URL
  const [loading, setLoading] = useState(false);

  // Fetch current background from backend for preview
  useEffect(() => {
    API.get("/settings")
      .then((res) => {
        if (res.data && res.data.homeBackground) {
          setPreview(res.data.homeBackground);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please select an image to upload");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("homeBackground", file);

      const res = await API.post("/settings/background", formData);
      if (res.data && res.data.homeBackground) {
        setPreview(res.data.homeBackground);
        setFile(null);
      }

      alert("Home background updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update background");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <h2>Home Page Background</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <label>Upload Background Image</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />

        {preview && (
          <div className="current-image">
            <p>Preview:</p>
            <img
              src={preview}
              alt="Preview"
              style={{
                width: "100%",
                maxWidth: "500px",
                height: "250px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Background"}
        </button>
      </form>
    </div>
  );
}
