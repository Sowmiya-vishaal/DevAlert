
const mongoose = require("mongoose");

// Define Incident Schema
const incidentSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High", "Critical"],
        default: "Medium"
    },

    status: {
        type: String,
        enum: ["Open", "In Progress", "Resolved"],
        default: "Open"
    }

}, {
    timestamps: true
});

// Create Incident Model
const Incident = mongoose.model("Incident", incidentSchema);

module.exports = Incident;
