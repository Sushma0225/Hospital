import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminCommon.css"; // make sure CSS is imported

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    speciality: "",
    experience: "",
    image: null,
  });

  // Fetch doctors on mount
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error("Failed to fetch doctors", err);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("speciality", form.speciality);
    formData.append("experience", form.experience);
    if (form.image) formData.append("image", form.image);

    try {
      if (editId) {
        await API.put(`/doctors/${editId}`, formData);
        alert("Doctor updated successfully!");
      } else {
        await API.post("/doctors", formData);
        alert("Doctor added successfully!");
      }

      setForm({ name: "", speciality: "", experience: "", image: null });
      setEditId(null);
      fetchDoctors();
    } catch (err) {
      console.error(err);
      alert("Error saving doctor");
    }
  };

  const handleEdit = (doc) => {
    setEditId(doc._id);
    setForm({
      name: doc.name,
      speciality: doc.speciality,
      experience: doc.experience,
      image: null,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await API.delete(`/doctors/${id}`);
        fetchDoctors();
      } catch (err) {
        console.error(err);
        alert("Failed to delete doctor");
      }
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Doctors</h2>

      {/* FORM */}
      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="name"
          placeholder="Doctor Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="speciality"
          placeholder="Speciality"
          value={form.speciality}
          onChange={handleChange}
          required
        />

        <input
          name="experience"
          placeholder="Experience (e.g., 10 years)"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required={!editId}
        />

        {editId && (
          <div style={{ marginTop: 10 }}>
            <p>Current Image:</p>
            {doctors.find(d => d._id === editId)?.image ? (
              <img
                src={doctors.find(d => d._id === editId).image}
                alt="current"
                width="120"
                style={{ borderRadius: "8px" }}
              />
            ) : (
              <span>No image</span>
            )}
          </div>
        )}

        <button type="submit">{editId ? "Update Doctor" : "Add Doctor"}</button>
      </form>

      {/* TABLE */}
      <div className="admin-table" style={{ marginTop: "30px" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Speciality</th>
              <th>Experience</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doc) => (
              <tr key={doc._id}>
                <td>{doc.name}</td>
                <td>{doc.speciality}</td>
                <td>{doc.experience}</td>
                <td>
                  {doc.image ? (
                    <img src={doc.image} alt="" width="60" style={{ borderRadius: "6px" }} />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(doc)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(doc._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {doctors.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "15px" }}>
                  No doctors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDoctors;
