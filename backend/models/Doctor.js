import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  speciality: {
    type: String,
    required: true,
  },
  experience: {
    type: String,
    required: true,
  },
  image: {
    type: String, // image URL
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
