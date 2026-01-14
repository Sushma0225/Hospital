import express from "express";
import {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";

import adminAuth from "../middleware/adminAuth.js";
import upload from "../middleware/upload.js"; // ✅ multer

const router = express.Router();

// Public
router.get("/", getDoctors);

// Admin (with image upload)
router.post("/", adminAuth, upload.single("image"), addDoctor);
router.put("/:id", adminAuth, upload.single("image"), updateDoctor);
router.delete("/:id", adminAuth, deleteDoctor);

export default router;
