import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { 
    type: String, 
    required: true, 
    trim: true, 
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  status: { type: String, enum: ["unread", "read"], default: "unread" },
}, { timestamps: true });

export default mongoose.model("Contact", contactSchema);
