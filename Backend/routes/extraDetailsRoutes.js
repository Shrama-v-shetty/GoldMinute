const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/User");

console.log("✅ ExtraDetailsRoutes loaded");

/* ================= SAVE / UPDATE EXTRA DETAILS ================= */
router.post("/save-extra", async (req, res) => {
  console.log("POST /save-extra", req.body);

  const {
    userId,
    id,
    bloodGroup,
    dateOfBirth,
    gender,
    address,
    emergencyContactName,
    emergencyContactNumber,
    relationship,
    allergies,
    medicalConditions,
    currentMedications,
    organDonor,
    medicalNotes,
    profilePhoto
  } = req.body;

  const resolvedUserId = userId || id;

  if (!resolvedUserId) {
    return res.status(400).json({ message: "User ID required" });
  }

  if (!mongoose.Types.ObjectId.isValid(resolvedUserId)) {
    return res.status(400).json({ message: "Invalid User ID" });
  }

  try {
    // QR always points to this profile
    const profileLink = `http://localhost:5000/profile/${resolvedUserId}`;

    const extraDetails = {
      bloodGroup,
      dateOfBirth,
      gender,
      address,
      emergencyContactName,
      emergencyContactNumber,
      relationship,
      allergies,
      medicalConditions,
      currentMedications,
      organDonor,
      medicalNotes,
      profilePhoto
    };

    const user = await User.findByIdAndUpdate(
      resolvedUserId,
      {
        $set: {
          extraDetails,
          qrCodeValue: profileLink
        }
      },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile saved successfully",
      user,
      qrCodeValue: profileLink
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
/* ================= GET ALL USERS ================= */
router.get("/all-users", async (req, res) => {
  try {

    const users = await User.find(
      {},
      {
        password: 0,
        __v: 0
      }
    );

    res.json(users);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});
/* ================= GET EXTRA DETAILS ================= */
/* ================= GET USER EXTRA DETAILS ================= */
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("-password -__v");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      success: true,
      profileComplete: !!user.extraDetails?.bloodGroup,
      profileUrl: user.qrCodeValue || "",
      qrCodeValue: user.qrCodeValue || "",
      extraDetails: user.extraDetails || {}
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});


/* ================= TEST ================= */
router.get("/test", (req, res) => {
  res.send("ExtraDetails Route Working!");
});

module.exports = router;