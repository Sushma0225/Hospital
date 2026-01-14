
// index.js – Main Server File

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Routes

import appointmentRoutes from "./routes/appointmentRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

// contactInfoRoutes

import aboutRoutes from "./routes/aboutRoutes.js";
import homeRoutes from "./routes/homeRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// Node.js path utilities for static files

import path from "path";
import { fileURLToPath } from "url";

// ==============================
// Load environment variables
// ==============================
dotenv.config();

// ==============================
// Connect to MongoDB
// ==============================
connectDB();

// ==============================
// Initialize Express app
// ==============================
const app = express();

// ==============================
// Middleware
// ==============================
app.use(cors()); // Enable CORS for all origins
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded form data

// ==============================
// Serve uploaded images statically
// ==============================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve all files in uploads folder at /uploads URL
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==============================
// API Routes
// ==============================
app.use("/api/about", aboutRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/contacts", contactRoutes); // plural consistent
// /api/contact-info removed
app.use("/api/home", homeRoutes);
app.use("/api/settings", homeRoutes);
app.use("/api/gallery", galleryRoutes); // gallery routes with upload/delete/fetch
app.use("/api/doctors", doctorRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/auth", authRoutes);

// ==============================
// Root route
// ==============================
app.get("/", (req, res) => {
  res.send("Hospital Backend Running 🚀");
});

// ==============================
// Start server
// ==============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
