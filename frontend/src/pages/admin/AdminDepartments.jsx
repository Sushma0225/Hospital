import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminCommon.css"; // ensure pastel CSS is loaded

function AdminDepartments() {
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.error("Failed to fetch departments:", err);
    }
  };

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
    formData.append("description", form.description);
    if (form.image) formData.append("image", form.image);

    try {
      if (editId) {
        await API.put(`/departments/${editId}`, formData);
        alert("Department updated successfully!");
      } else {
        await API.post("/departments", formData);
        alert("Department added successfully!");
      }

      setForm({ name: "", description: "", image: null });
      setEditId(null);
      fetchDepartments();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const handleEdit = (dept) => {
    setForm({
      name: dept.name,
      description: dept.description,
      image: null,
    });
    setEditId(dept._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      try {
        await API.delete(`/departments/${id}`);
        fetchDepartments();
      } catch (err) {
        console.error(err);
        alert("Failed to delete department!");
      }
    }
  };

  return (
    <div className="admin-page">
      <h2>Manage Departments</h2>

      {/* FORM */}
      <form
        className="admin-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <input
          name="name"
          placeholder="Department Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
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
          <div style={{ marginTop: 8 }}>
            <p>Current image:</p>
            {departments.find(d => d._id === editId)?.image ? (
              <img
                src={departments.find(d => d._id === editId).image}
                alt="current"
                width="120"
                style={{ borderRadius: "8px" }}
              />
            ) : (
              <span>No image</span>
            )}
          </div>
        )}

        <button type="submit">
          {editId ? "Update Department" : "Add Department"}
        </button>
      </form>

      {/* TABLE */}
      <div className="admin-table" style={{ marginTop: "30px" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((dept) => (
              <tr key={dept._id}>
                <td>{dept.name}</td>
                <td>{dept.description}</td>
                <td>
                  {dept.image ? (
                    <img
                      src={dept.image}
                      alt={dept.name}
                      width="60"
                      style={{ borderRadius: "6px" }}
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(dept)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(dept._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "15px" }}>
                  No departments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDepartments;
