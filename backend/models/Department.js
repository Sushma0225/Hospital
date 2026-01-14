import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // stores filename
      required: false, // ✅ allow update without re-upload
    },
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);
