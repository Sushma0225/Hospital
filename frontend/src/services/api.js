import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// attach token from localStorage to every request
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => Promise.reject(error));

// if we receive 401, remove token and redirect to login
API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      window.location = "/login";
    }
    return Promise.reject(err);
  }
);

export default API;
