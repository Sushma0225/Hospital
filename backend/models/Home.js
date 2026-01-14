import mongoose from "mongoose";

const HomeSchema = new mongoose.Schema({
  homeBackground: {
    type: String,
    default: "",
  },
  // Contact information for the Contact page (editable via admin panel)
  address: {
    type: String,
    default: "",
  },
  phone: {
    type: String,
    default: "",
  },
  email: {
    type: String,
    default: "",
  },
  mapEmbed: {
    type: String,
    default: "",
  },
}, { timestamps: true });

export default mongoose.model("Home", HomeSchema);
