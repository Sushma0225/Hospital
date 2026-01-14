import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// attach token for every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token"); // must be set after login
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
