const express = require("express");
const router = express.Router();
const Emergency = require("../models/Emergency");
const User = require("../models/User");


// Calculate distance between two GPS coordinates
function getDistance(lat1, lon1, lat2, lon2) {

    const R = 6371; // Earth's radius in km

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}
// POST new emergency
router.post("/", async (req, res) => {
  try {
    const payload = req.body || {};

    const citizenId = payload.citizenId;

    const normalizedPayload = {
      citizenId,

      name: payload.name || "Anonymous",
      phone: payload.phone || "Not provided",

      incident: payload.incident,
      role: payload.role,
      severity: payload.severity,
      unconscious: payload.unconscious,
      numberInjured: payload.numberInjured,

      victimTypes: Array.isArray(payload.victimTypes)
        ? payload.victimTypes
        : [],

      immediateDanger: Array.isArray(payload.immediateDanger)
        ? payload.immediateDanger
        : [],

      locationInput: payload.locationInput,

      shareDetails: payload.shareDetails || "no",

      qrChoice: payload.qrChoice || "continue",

      uploadedPhoto: payload.uploadedPhoto || "",

      // QR Medical Report Link
      qrMedicalReport: payload.qrMedicalReport || "",

      status: "Pending"
    };

  // ================= FIND NEAREST HOSPITAL =================

let assignedHospital = null;
let assignedAmbulance = null;

if (payload.locationInput) {

    const [lat, lng] = payload.locationInput
        .split(",")
        .map(Number);

    const hospitals = await User.find({
        role: "hospital"
    });

    let shortestDistance = Infinity;

    for (const hospital of hospitals) {

        if (
    hospital.location &&
    hospital.location.latitude != null &&
    hospital.location.longitude != null
) {

            const distance = getDistance(
                lat,
                lng,
                hospital.location.latitude,
                hospital.location.longitude
            );

            console.log(
                hospital.hospitalName,
                "Distance:",
                distance
            );

            if (distance < shortestDistance) {

                shortestDistance = distance;
                assignedHospital = hospital;

            }
        }
    }

    if (assignedHospital) {

        assignedAmbulance = await User.findOne({
            role: "ambulance",
            hospitalId: assignedHospital._id
        });

    }
}

console.log("Nearest Hospital:", assignedHospital?.hospitalName);
console.log("Assigned Ambulance:", assignedAmbulance?.driverName);
// Create emergency
const newEmergency = new Emergency({
    ...normalizedPayload,

    assignedHospital: assignedHospital
        ? assignedHospital._id
        : null,

    assignedAmbulance: assignedAmbulance
        ? assignedAmbulance._id
        : null
});

    await newEmergency.save();

    res.status(201).json({
      message: "Emergency reported successfully!",
      emergency: newEmergency
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});

// GET all emergencies (for Hospital Dashboard)
router.get("/", async (req, res) => {
  try {
    const emergencies = await Emergency.find().sort({
      createdAt: -1
    });

    res.status(200).json(emergencies);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});

// GET emergencies assigned to a hospital
router.get("/hospital/:hospitalId", async (req, res) => {
  try {
    const emergencies = await Emergency.find({
      assignedHospital: req.params.hospitalId
    }).sort({
      createdAt: -1
    });

    res.status(200).json(emergencies);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});
// GET emergencies assigned to an ambulance
router.get("/ambulance/:ambulanceId", async (req, res) => {
    try {

        const emergencies = await Emergency.find({
            assignedAmbulance: req.params.ambulanceId
        })
        .populate("assignedHospital", "hospitalName")
        .sort({ createdAt: -1 });

        res.status(200).json(emergencies);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
});

// Ambulance accepts a case
router.put("/:id/accept", async (req, res) => {
    try {

        const emergency = await Emergency.findById(req.params.id);

        if (!emergency) {
            return res.status(404).json({
                message: "Emergency not found"
            });
        }

        emergency.status = "Accepted";

        await emergency.save();

        res.json({
            message: "Case accepted",
            emergency
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
});

router.put("/:id/pick-up", async (req, res) => {

    try {

        const emergency = await Emergency.findById(req.params.id);

        if (!emergency) {
            return res.status(404).json({
                message: "Emergency not found"
            });
        }

        emergency.status = "Patient Picked Up";

        await emergency.save();

        res.json(emergency);

    } catch (err) {
        res.status(500).json({
            message: "Server error"
        });
    }

});
router.put("/:id/arrived", async (req, res) => {

    try {

        const emergency = await Emergency.findById(req.params.id);

        if (!emergency) {
            return res.status(404).json({
                message: "Emergency not found"
            });
        }

        emergency.status = "Completed";
        emergency.completed = true;

        await emergency.save();

        res.json(emergency);

    } catch (err) {
        res.status(500).json({
            message: "Server error"
        });
    }

});

// GET a single emergency by ID
router.get("/:id", async (req, res) => {
    try {

        const emergency = await Emergency.findById(req.params.id)
            .populate("assignedHospital", "hospitalName")
            .populate("assignedAmbulance", "driverName ambulanceNumber");

        if (!emergency) {
            return res.status(404).json({
                message: "Emergency not found"
            });
        }

        res.json(emergency);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Server error"
        });
    }
});
module.exports = router;

