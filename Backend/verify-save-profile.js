const mongoose = require('mongoose');
const User = require('./models/User');
const fetch = require('node-fetch');

(async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/mindmates', { serverSelectionTimeoutMS: 5000 });
    const user = await User.create({
      name: 'Temp Profile User',
      email: 'temp-profile-' + Date.now() + '@example.com',
      password: '123456',
      role: 'citizen'
    });

    const payload = {
      userId: user._id.toString(),
      bloodGroup: 'O+',
      dateOfBirth: '2000-01-01',
      gender: 'Male',
      address: 'Test',
      emergencyContactName: 'Test',
      emergencyContactNumber: '123',
      relationship: 'Friend',
      allergies: 'None',
      medicalConditions: 'None',
      currentMedications: 'None',
      organDonor: 'Yes',
      medicalNotes: 'None',
      profilePhoto: ''
    };

    const res = await fetch('http://127.0.0.1:5000/api/extra/save-extra', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const text = await res.text();
    console.log('STATUS', res.status);
    console.log('BODY', text);
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
})();
