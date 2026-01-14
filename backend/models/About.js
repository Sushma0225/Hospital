import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema({
  heroImage: String,
  history: String,
  mission: String,
  vision: String,
  values: [String],
  facilities: [
    {
      title: String,
      image: String,
    },
  ],
  whyChooseUs: String,
}, { timestamps: true });

export default mongoose.model("About", aboutSchema);
