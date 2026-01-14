import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/AdminTable.css";

function AdminContacts() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [contactInfo, setContactInfo] = useState({});
  const [contactLoading, setContactLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => { fetchMessages(); fetchContactInfo(); }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true); setError(null);
      const res = await API.get("/contacts");
      setMessages(res.data.messages || res.data);
    } catch (err) {
      console.error(err); setError("Failed to load messages");
    } finally { setLoading(false); }
  };

  const fetchContactInfo = async () => {
    try {
      setContactLoading(true);
      const res = await API.get("/home");
      setContactInfo(res.data || {});
    } catch (err) { console.error(err); }
    finally { setContactLoading(false); }
  };

  const saveContactInfo = async () => {
    try {
      setSaving(true);
      setSaveError(false);
      const res = await API.put("/home", contactInfo);
      setContactInfo(res.data);
      setSaveMessage("Contact info saved successfully");
      setSaveError(false);
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (err) {
      console.error("Save error:", err);
      const msg = err?.response?.data?.message || err.message || "Failed to save contact info";
      setSaveMessage(msg);
      setSaveError(true);
      setTimeout(() => setSaveMessage(""), 5000);
    }
    finally { setSaving(false); }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      setDeletingId(id);
      await API.delete(`/contacts/${id}`);
      setMessages(messages.filter((msg) => msg._id !== id));
    } catch (err) { console.error(err); alert("Failed to delete"); }
    finally { setDeletingId(null); }
  };

  const toggleRead = async (id) => {
    try {
      const res = await API.put(`/contacts/toggle/${id}`);
      setMessages(messages.map(m => m._id === id ? {...m, status: res.data.status} : m));
    } catch (err) { console.error(err); }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading messages...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

  return (
    <div className="admin-table-container">
      <div className="admin-table">
        <h2>Contact Messages</h2>

        <div className="admin-contact-settings" style={{ marginBottom: 20 }}>
          <h3>Contact Info</h3>
          {contactLoading ? <p>Loading...</p> : (
            <>
              <div className="info-cards" style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                <div className="card" style={{ flex:'1 1 250px' }}><h4>Address</h4>
                  <input value={contactInfo.address || ""} onChange={(e)=> setContactInfo({...contactInfo, address:e.target.value})} />
                </div>
                <div className="card" style={{ flex:'1 1 200px' }}><h4>Phone</h4>
                  <input value={contactInfo.phone || ""} onChange={(e)=> setContactInfo({...contactInfo, phone:e.target.value})} />
                </div>
                <div className="card" style={{ flex:'1 1 250px' }}><h4>Email</h4>
                  <input value={contactInfo.email || ""} onChange={(e)=> setContactInfo({...contactInfo, email:e.target.value})} />
                </div>
              </div>
              <div style={{ marginTop:10 }}>
                <button className="save-btn" onClick={saveContactInfo} disabled={saving}>{saving ? "Saving..." : "Save Contact Info"}</button>
              </div>
              {saveMessage && <p style={{color: saveError ? "red" : "green"}}>{saveMessage}</p>}
            </>
          )}
        </div>

        {messages.length === 0 ? <p>No messages</p> : (
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.map(msg => (
                <tr key={msg._id} >
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.subject || "-"}</td>
                  <td>{msg.message}</td>
                  <td>{new Date(msg.createdAt).toLocaleString()}</td>
                  <td>
                    <button onClick={() => toggleRead(msg._id)}>{msg.status}</button>
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteMessage(msg._id)} disabled={deletingId===msg._id}>{deletingId===msg._id ? "Deleting..." : "Delete"}</button>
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

export default AdminContacts;