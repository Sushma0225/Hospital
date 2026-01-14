import Gallery from "../models/Gallery.js";
import fs from "fs";
import path from "path";

// Get all images
export const getGallery = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Add image (Admin)
export const addImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/gallery/${req.file.filename}`;

    const image = new Gallery({ image: imageUrl });
    await image.save();

    res.status(201).json(image);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete image (Admin)
export const deleteImage = async (req, res) => {
  try {
    const image = await Gallery.findById(req.params.id);
    if (!image) return res.status(404).json({ message: "Image not found" });

    // Remove file from uploads folder
    const filename = image.image.split("/").pop();
    const filePath = path.join(process.cwd(), "uploads", "gallery", filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
