import express from "express";
import {
  createAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/", createAppointment);

router.get("/", adminAuth, getAppointments);

router.patch("/:id", adminAuth, updateAppointment);

router.delete("/:id", adminAuth, deleteAppointment);

export default router;
