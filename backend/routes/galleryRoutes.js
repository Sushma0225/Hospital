import express from "express";
import adminAuth from "../middleware/adminAuth.js"; // your auth middleware
import upload from "../middleware/upload.js";       // multer setup
import { getGallery, addImage, deleteImage } from "../controllers/galleryController.js";
import path from "path";

const router = express.Router();

// Serve static uploads folder
router.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Public: view gallery
router.get("/", getGallery);

// Admin only: upload image
router.post("/", adminAuth, upload.single("image"), addImage);

// Admin only: delete image
router.delete("/:id", adminAuth, deleteImage);

export default router;
