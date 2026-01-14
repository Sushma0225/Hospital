import Appointment from "../models/Appointment.js";

// ==============================
// Create a new appointment
// ==============================
export const createAppointment = async (req, res) => {
  try {
    const {
      patientName,
      phone,
      email,
      department,
      doctor,
      date,
      problem,
    } = req.body;

    // Basic validation
    if (!patientName || !phone || !department || !doctor || !date) {
      return res.status(400).json({ msg: "Required fields missing" });
    }

    const appointment = await Appointment.create({
      patientName,
      phone,
      email,
      department,
      doctor,
      date,
      problem,
    });

    res.status(201).json({
      success: true,
      msg: "Appointment booked successfully",
      appointment,
    });
  } catch (err) {
    console.error("Error creating appointment:", err);
    res.status(500).json({ msg: "Failed to book appointment" });
  }
};

// ==============================
// Get all appointments (ADMIN)
// ==============================
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json(appointments);
  } catch (err) {
    console.error("Error fetching appointments:", err);
    res.status(500).json({ msg: "Failed to fetch appointments" });
  }
};

// ==============================
// Update appointment
// ==============================
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    res.json({ msg: "Appointment updated", appointment });
  } catch (err) {
    console.error("Error updating appointment:", err);
    res.status(500).json({ msg: "Failed to update appointment" });
  }
};

// ==============================
// Delete appointment
// ==============================
export const deleteAppointment = async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    res.json({ msg: "Appointment deleted successfully" });
  } catch (err) {
    console.error("Error deleting appointment:", err);
    res.status(500).json({ msg: "Failed to delete appointment" });
  }
};
