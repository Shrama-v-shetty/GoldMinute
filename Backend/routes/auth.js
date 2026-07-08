const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const {
  name,
  email,
  password,
  role,
  hospitalName,
  hospitalId,
  address,
  latitude,
  longitude,
  contactNumber,
  driverName,
  ambulanceNumber,
  drivingLicenseNumber
} = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    const normalizedName =
      name ||
      (role === "hospital"
        ? hospitalName
        : role === "ambulance"
        ? driverName
        : "Citizen User");

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    if (role !== "anonymous" && !password) {
      return res.status(400).json({ message: "Password required" });
    }

    if (role !== "anonymous" && !normalizedEmail) {
      return res.status(400).json({ message: "Email required" });
    }

    /* Anonymous Registration */
    if (role === "anonymous") {
      const user = new User({
        name: "Anonymous",
        role: "anonymous"
      });

      await user.save();

      return res.status(201).json({
        message: "Anonymous user created",
        user
      });
    }

    /* Check existing email */
    const existingUser = await User.findOne({
      email: normalizedEmail,
      role
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }
if (role === "ambulance") {
  const hospital = await User.findById(hospitalId);

  if (!hospital || hospital.role !== "hospital") {
    return res.status(400).json({
      message: "Invalid hospital selected"
    });
  }
}
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
      role,
...(role === "hospital"
  ? {
      hospitalName,
      address,

      location: {
    latitude: Number(latitude) || 0,
    longitude: Number(longitude) || 0
},

      contactNumber
    }
  : {}),

      ...(role === "ambulance"
  ? {
      driverName,
      ambulanceNumber,
      drivingLicenseNumber,
      hospitalId,
      contactNumber
    }
  : {})
    });

    await user.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});


/* ================= LOGIN ================= */

router.post("/login", async (req, res) => {
  try {

    const { email, password, role } = req.body;

    /* Anonymous Login */

    if (role === "anonymous") {

      const user = new User({
        name: "Anonymous",
        role: "anonymous"
      });

      await user.save();

      return res.status(200).json({
        message: "Logged in anonymously",
        user
      });
    }

    if (!role || !password) {
      return res.status(400).json({
        message: "Missing login details"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      return res.status(400).json({
        message: "Email required"
      });
    }

    const user = await User.findOne({
      email: normalizedEmail,
      role
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});
/* ================= GET ALL HOSPITALS ================= */

router.get("/hospitals", async (req, res) => {
  try {
    const hospitals = await User.find(
  { role: "hospital" },
  {
    hospitalName: 1,
    address: 1,
    contactNumber: 1,
    location: 1
  }
);

    res.json(hospitals);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;
