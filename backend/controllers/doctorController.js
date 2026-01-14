import Doctor from "../models/Doctor.js";
import fs from "fs";
import path from "path";

const fileUrl = (req, filename) => `${req.protocol}://${req.get("host")}/uploads/gallery/${filename}`;

// GET doctors (Public)
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    const normalized = doctors.map(d => {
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

// ADD doctor (Admin)
export const addDoctor = async (req, res) => {
  try {
    console.log('addDoctor called. file:', req.file);
    const imageUrl = req.file ? fileUrl(req, req.file.filename) : null;

    const doctor = new Doctor({
      name: req.body.name,
      speciality: req.body.speciality,
      experience: req.body.experience,
      image: imageUrl,
    });

    await doctor.save();
    res.status(201).json(doctor);
  } catch (error) {
    console.error('addDoctor error:', error);
    res.status(500).json({ message: error.message });
  }
};

// UPDATE doctor (Admin)
export const updateDoctor = async (req, res) => {
  try {
    const data = {
      name: req.body.name,
      speciality: req.body.speciality,
      experience: req.body.experience,
    };

    // If new image uploaded
    if (req.file) {
      // delete old file
      const existing = await Doctor.findById(req.params.id);
      if (existing && existing.image) {
        const oldFilename = path.basename(existing.image);
        const oldPath = path.join(process.cwd(), "uploads", "gallery", oldFilename);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      data.image = fileUrl(req, req.file.filename);
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    res.json(updatedDoctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE doctor (Admin)
export const deleteDoctor = async (req, res) => {
  try {
    const existing = await Doctor.findById(req.params.id);
    if (existing && existing.image) {
      const oldFilename = path.basename(existing.image);
      const oldPath = path.join(process.cwd(), "uploads", "gallery", oldFilename);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
