import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/admin/AdminTable.css";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all appointments
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(res.data);
    } catch (err) {
      console.error("Failed to fetch appointments:", err);
      setError(err.response?.data?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Delete an appointment
  const deleteAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;

    const originalAppointments = [...appointments];
    setAppointments(appointments.filter((a) => a._id !== id));

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      setAppointments(originalAppointments);
      alert("Failed to delete appointment");
    }
  };

  if (loading) return <p className="admin-loading">Loading appointments...</p>;
  if (error) return <p className="admin-error">{error}</p>;

  return (
    <div className="admin-table-container">
      <div className="admin-table">
        <h2>Appointments</h2>
        {appointments.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Problem</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a._id}>
                  <td>{a.patientName}</td>
                  <td>{a.email}</td>
                  <td>{a.phone}</td>
                  <td>{a.doctor}</td>
                  <td>{a.department}</td>
                  <td>{new Date(a.date).toLocaleDateString()}</td>
                  <td>{a.problem || "-"}</td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteAppointment(a._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminAppointments;
