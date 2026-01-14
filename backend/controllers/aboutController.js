import About from "../models/About.js";


// GET about (Public)
export const getAbout = async (req, res) => {
  const about = await About.findOne();
  res.json(about);
};

// CREATE or UPDATE about (Admin)
export const saveAbout = async (req, res) => {
  let about = await About.findOne();

  if (about) {
    about = await About.findByIdAndUpdate(about._id, req.body, { new: true });
    res.json({ message: "About updated", about });
  } else {
    about = new About(req.body);
    await about.save();
    res.json({ message: "About created", about });
  }
};
