const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const locationRoutes = require("./routes/location");
const emergencyRoutes = require("./routes/emergency");
const chatRoutes = require("./routes/chatRoute");
const extraRoutes = require("./routes/extraDetailsRoutes");
const profileRoutes = require("./routes/profile");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/goldminutes";

// ---------------- Middleware ----------------
app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500", "http://127.0.0.1:3000", "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true
}));
app.use(express.json());

// ---------------- Routes ----------------
app.use("/api/auth", authRoutes);
app.use("/api/location", locationRoutes);
app.use("/api/emergencies", emergencyRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/extra", extraRoutes);
app.use("/profile", profileRoutes);

app.get("/", (req, res) => res.send("MindMates Backend Running"));

// ---------------- PUT Ambulance (keep yours) ----------------
app.put("/api/emergencies/:id/ambulance", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const Emergency = require("./models/Emergency"); // make sure model exists

  try {
    const emergency = await Emergency.findByIdAndUpdate(id, { ambulanceStatus: status }, { new: true });
    res.json(emergency);
  } catch (err) {
    res.status(500).json({ error: "Failed to update ambulance status" });
  }
});

// ---------------- Connect DB & Start Server ----------------
const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    });
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

startServer();




