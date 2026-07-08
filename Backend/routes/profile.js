const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).send("<h2>User not found</h2>");
    }

    const extra = user.extraDetails || {};

   res.send(`
<!DOCTYPE html>
<html>

<head>

<title>GoldMinute Emergency Profile</title>

<style>

body{
    margin:0;
    background:#eef5f4;
    font-family:Arial,sans-serif;
}

.container{
    width:700px;
    margin:40px auto;
    background:white;
    border-radius:15px;
    overflow:hidden;
    box-shadow:0 10px 25px rgba(0,0,0,.2);
}

.header{
    background:#0b8457;
    color:white;
    text-align:center;
    padding:25px;
}

.header h1{
    margin:0;
}

.section{
    padding:25px;
}

.item{
    margin:12px 0;
    font-size:18px;
}

.title{
    color:#0b8457;
    border-bottom:2px solid #ddd;
    padding-bottom:8px;
    margin-top:25px;
}

.blood{
    display:inline-block;
    background:#d90429;
    color:white;
    padding:6px 15px;
    border-radius:25px;
    font-weight:bold;
}

.footer{
    text-align:center;
    padding:15px;
    background:#f7f7f7;
    color:#777;
}

</style>

</head>

<body>

<div class="container">

<div class="header">

<h1>🚑 GoldMinute</h1>

<p>Emergency Medical Profile</p>

</div>

<div class="section">

<div class="item"><b>👤 Name :</b> ${user.name}</div>

<div class="item">
<b>🩸 Blood Group :</b>
<span class="blood">${extra.bloodGroup || "-"}</span>
</div>

<div class="item"><b>🎂 Date of Birth :</b> ${extra.dateOfBirth || "-"}</div>

<div class="item"><b>⚧ Gender :</b> ${extra.gender || "-"}</div>

<div class="item"><b>🏠 Address :</b> ${extra.address || "-"}</div>

<h2 class="title">📞 Emergency Contact</h2>

<div class="item"><b>Name :</b> ${extra.emergencyContactName || "-"}</div>

<div class="item"><b>Phone :</b> ${extra.emergencyContactNumber || "-"}</div>

<div class="item"><b>Relationship :</b> ${extra.relationship || "-"}</div>

<h2 class="title">🏥 Medical Information</h2>

<div class="item"><b>⚠ Allergies :</b> ${extra.allergies || "-"}</div>

<div class="item"><b>❤️ Medical Conditions :</b> ${extra.medicalConditions || "-"}</div>

<div class="item"><b>💊 Current Medications :</b> ${extra.currentMedications || "-"}</div>

<div class="item"><b>🫀 Organ Donor :</b> ${extra.organDonor || "-"}</div>

<div class="item"><b>📝 Notes :</b> ${extra.medicalNotes || "-"}</div>

</div>

<div class="footer">

GoldMinute Emergency Response System

</div>

</div>

</body>

</html>
`);

  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;