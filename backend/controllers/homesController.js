import Home from "../models/Home.js";
import fs from "fs";
import path from "path";

// GET settings (Public)
export const getSettings = async (req, res) => {
  try {
    let settings = await Home.findOne();
    if (!settings) {
      settings = new Home();
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE or UPDATE settings (Admin)
export const saveSettings = async (req, res) => {
  try {
    console.log('saveSettings called. file:', req.file);
    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/saveSettings/${req.file.filename}`;

    // Find existing settings
    let settings = await Home.findOne();

    if (settings) {
      // Delete old file if exists
      if (settings.homeBackground) {
        const oldPath = path.join(process.cwd(), "uploads", "saveSettings", path.basename(settings.homeBackground));
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      // Update with new image
      settings.homeBackground = imageUrl;
      await settings.save();
    } else {
      // Create new settings
      settings = new Home({ homeBackground: imageUrl });
      await settings.save();
    }

    res.status(200).json(settings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE general settings (Admin)
export const updateSettings = async (req, res) => {
  try {
    console.log('updateSettings called. body:', req.body);
    const { address, phone, email, mapEmbed } = req.body;

    let settings = await Home.findOne();

    if (!settings) {
      settings = new Home({ address, phone, email, mapEmbed });
      await settings.save();
    } else {
      if (address !== undefined) settings.address = address;
      if (phone !== undefined) settings.phone = phone;
      if (email !== undefined) settings.email = email;
      if (mapEmbed !== undefined) settings.mapEmbed = mapEmbed;
      await settings.save();
    }

    res.status(200).json(settings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
