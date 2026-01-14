import express from "express";
import multer from "multer";
import adminAuth from "../middleware/adminAuth.js";
import { getSettings, saveSettings, updateSettings } from "../controllers/homesController.js";

const router = express.Router();

// Multer setup for saving files in uploads/saveSettings
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/saveSettings"); // folder must exist
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.get("/", getSettings); // GET settings
router.post("/background", upload.single("homeBackground"), saveSettings); // POST upload/update
// Update general settings (admin only)
router.put("/", adminAuth, updateSettings);

export default router;
