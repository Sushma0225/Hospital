import multer from "multer";
import path from "path";
import fs from "fs";

// =============================
// Ensure uploads/gallery folder exists
// =============================
const galleryFolder = path.join(process.cwd(), "uploads", "gallery");
if (!fs.existsSync(galleryFolder)) {
  fs.mkdirSync(galleryFolder, { recursive: true });
}

// =============================
// Multer storage configuration
// =============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, galleryFolder); // save files to uploads/gallery
  },
  filename: (req, file, cb) => {
    // Use timestamp + original extension for uniqueness
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// =============================
// File filter (only images allowed)
// =============================
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// =============================
// Export multer instance
// =============================
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // Optional: max file size 5MB
});

export default upload;
