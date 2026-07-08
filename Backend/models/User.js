const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // Common fields
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: function () {
      return this.role !== "anonymous";
    },
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: function () {
      return this.role !== "anonymous";
    }
  },

  role: {
    type: String,
    enum: ["citizen", "hospital", "ambulance", "anonymous"],
    default: "citizen"
  },

  
/* ================= Hospital ================= */

hospitalName: String,
address: String,
contactNumber: String,

location: {
  latitude: {
    type: Number,
    default: 0
  },
  longitude: {
    type: Number,
    default: 0
  }
},

  /* ================= Ambulance ================= */

  driverName: String,
  ambulanceNumber: String,
  drivingLicenseNumber: String,

  // NEW FIELD
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },

  /* ================= Citizen Extra Details ================= */

  extraDetails: {
    bloodGroup: String,
    dateOfBirth: String,
    gender: String,
    address: String,
    emergencyContactName: String,
    emergencyContactNumber: String,
    relationship: String,
    allergies: String,
    medicalConditions: String,
    currentMedications: String,
    organDonor: String,
    medicalNotes: String,
    profilePhoto: String
  },

  qrCodeValue: String,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("User", userSchema);


