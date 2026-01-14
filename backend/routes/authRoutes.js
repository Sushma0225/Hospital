import express from "express";
import { loginAdmin } from "../controllers/authController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/login", loginAdmin);

// Returns decoded token payload (useful to verify token in development)
router.get("/me", auth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
