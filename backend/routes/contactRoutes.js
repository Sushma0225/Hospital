import express from "express";
import {
  sendMessage,
  getMessages,
  deleteMessage,
} from "../controllers/contactController.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// ==============================
// USER: Send a contact message
// POST /api/contacts
// ==============================
router.post("/", sendMessage);

// ==============================
// ADMIN: Get all contact messages
// GET /api/contacts
// ==============================
router.get("/", adminAuth, getMessages);

// ==============================
// ADMIN: Delete a specific message
// DELETE /api/contacts/:id
// ==============================
router.delete("/:id", adminAuth, deleteMessage);

export default router;
