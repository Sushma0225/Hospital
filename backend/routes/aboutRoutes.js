import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
  getAbout,
  saveAbout,
} from "../controllers/aboutController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Ensure uploads/about exists
const aboutFolder = path.join(process.cwd(), "uploads", "about");
if (!fs.existsSync(aboutFolder)) {
  fs.mkdirSync(aboutFolder, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, aboutFolder),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.get("/", getAbout);                // public
router.post("/", adminAuth, saveAbout);   // admin

// Upload about images (hero or facility images)
router.post("/upload", adminAuth, upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/about/${req.file.filename}`;
  res.json({ imageUrl });
});

export default router;
