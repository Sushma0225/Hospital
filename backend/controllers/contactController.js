import Contact from "../models/Contact.js";

// ==============================
// USER: Send a message
// ==============================
export const sendMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = new Contact({ name, email, subject, message });
    await contact.save();

    res.status(201).json({ message: "Message sent successfully" });
  } catch (err) {
    console.error("Error sending message:", err);
    res.status(500).json({ message: "Failed to send message" });
  }
};

// ==============================
// ADMIN: Get all messages with pagination
// ==============================
export const getMessages = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query; // pagination support
    const messages = await Contact.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Contact.countDocuments();
    res.status(200).json({ messages, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};

// ==============================
// ADMIN: Delete a message
// ==============================
export const deleteMessage = async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.status(200).json({ message: "Message deleted successfully" });
  } catch (err) {
    console.error("Error deleting message:", err);
    res.status(500).json({ message: "Failed to delete message" });
  }
};

// ==============================
// ADMIN: Mark message as read/unread
// ==============================
export const toggleReadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const msg = await Contact.findById(id);

    if (!msg) return res.status(404).json({ message: "Message not found" });

    msg.status = msg.status === "unread" ? "read" : "unread";
    await msg.save();

    res.status(200).json({ message: `Message marked as ${msg.status}`, status: msg.status });
  } catch (err) {
    console.error("Error toggling read status:", err);
    res.status(500).json({ message: "Failed to toggle read status" });
  }
};
