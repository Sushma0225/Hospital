import Department from "../models/Department.js";
import fs from "fs";
import path from "path";

// Helper to build public URL to saved gallery files
const fileUrl = (req, filename) => `${req.protocol}://${req.get("host")}/uploads/gallery/${filename}`;

// GET all departments (Public)
export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    // normalize image URLs for older entries that may store only filename
    const normalized = departments.map(d => {
      const obj = d.toObject();
      if (obj.image && !obj.image.startsWith("http")) {
        obj.image = `${req.protocol}://${req.get("host")}/uploads/gallery/${obj.image}`;
      }
      return obj;
    });
    res.json(normalized);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD department (Admin)
export const addDepartment = async (req, res) => {
  try {
    const imageUrl = req.file ? fileUrl(req, req.file.filename) : null;

    const department = new Department({
      name: req.body.name,
      description: req.body.description,
      image: imageUrl,
    });

    await department.save();
    res.status(201).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE department (Admin)
export const updateDepartment = async (req, res) => {
  try {
    const data = {
      name: req.body.name,
      description: req.body.description,
    };

    if (req.file) {
      // delete old file if exists
      const existing = await Department.findById(req.params.id);
      if (existing && existing.image) {
        const oldFilename = path.basename(existing.image);
        const oldPath = path.join(process.cwd(), "uploads", "gallery", oldFilename);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      data.image = fileUrl(req, req.file.filename);
    }

    const updatedDepartment = await Department.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    res.json(updatedDepartment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE department (Admin)
export const deleteDepartment = async (req, res) => {
  try {
    const existing = await Department.findById(req.params.id);
    if (existing && existing.image) {
      const oldFilename = path.basename(existing.image);
      const oldPath = path.join(process.cwd(), "uploads", "gallery", oldFilename);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: "Department deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
