import API from "../../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin/AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    if (!email || !password) {
      setError("Email and password are required");
      return false;
    }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }
    setError("");
    return true;
  };

  const login = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      const token = res.data.token;
      if (!token) throw new Error("No token received");
      localStorage.setItem("token", token);
      localStorage.setItem("role", "admin");
      // ensure API has the header for subsequent requests
      API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <h2>Admin Login</h2>
      {error && <div className="error" style={{ color: "red", marginBottom: 8 }}>{error}</div>}
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <button onClick={login} disabled={loading} style={{ marginTop: 8 }}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
}

export default AdminLogin; 
