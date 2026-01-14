import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    department: { type: String, required: true },
    doctor: { type: String, required: true },
    date: { type: String, required: true },
    problem: String,
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
