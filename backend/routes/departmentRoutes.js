import express from "express";
import {
  getDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

import adminAuth from "../middleware/adminAuth.js";
import upload from "../middleware/upload.js"; // ✅ multer

const router = express.Router();

// Public
router.get("/", getDepartments);

// Admin routes with file upload
router.post("/", adminAuth, upload.single("image"), addDepartment);
router.put("/:id", adminAuth, upload.single("image"), updateDepartment);
router.delete("/:id", adminAuth, deleteDepartment);

export default router;
