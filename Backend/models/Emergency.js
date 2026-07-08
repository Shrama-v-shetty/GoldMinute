const mongoose = require("mongoose");

const EmergencySchema = new mongoose.Schema({

    citizenId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    name:String,
    phone:String,

    incident:String,
    role:String,
    severity:String,
    unconscious:String,
    numberInjured:String,

    victimTypes:[String],
    immediateDanger:[String],

    locationInput:String,
shareDetails: String,
qrChoice: String,

uploadedPhoto: String,

qrMedicalReport: {
    type: String,
    default: ""
},

status: {
    type: String,
    default: "Pending"
},

    assignedHospital:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },

    assignedAmbulance:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },

    eta:{
        type:String,
        default:"Not Assigned"
    },

    completed:{
        type:Boolean,
        default:false
    }

},{timestamps:true});

module.exports = mongoose.model("Emergency",EmergencySchema);

