const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema({
    hospitalName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        default: ""
    },

    address: {
        type: String,
        default: ""
    },

    latitude: {
        type: Number,
        required: true
    },

    longitude: {
        type: Number,
        required: true
    },

    totalAmbulances: {
        type: Number,
        default: 0
    },

    availableAmbulances: {
        type: Number,
        default: 0
    }

}, { timestamps: true });

module.exports = mongoose.model("Hospital", HospitalSchema);