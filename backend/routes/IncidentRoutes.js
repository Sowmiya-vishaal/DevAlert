
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Incident = require("../models/Incident");

const isValidObjectId = (id) =>
    mongoose.Types.ObjectId.isValid(id) &&
    /^[0-9a-fA-F]{24}$/.test(id);

// POST API - Create an incident
router.post("/", async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        // Validate required fields
        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        // Create incident
        const newIncident = new Incident({
            title,
            description,
            priority
        });

        // Save to MongoDB
        const savedIncident = await newIncident.save();

        res.status(201).json({
            success: true,
            message: "Incident created successfully",
            data: savedIncident
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create incident",
            error: error.message
        });
    }
});

module.exports = router;

// GET API - Get all incidents
router.get("/", async (req, res) => {
    try {
        const incidents = await Incident.find();

        res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve incidents",
            error: error.message
        });
    }
});

 // PUT API - Update incident
router.put("/:id", async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID"
            });
        }

        const updatedIncident = await Incident.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedIncident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            data: updatedIncident
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update incident",
            error: error.message
        });
    }
});

// DELETE API - Delete an incident
router.delete("/:id", async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID"
            });
        }

        const deletedIncident = await Incident.findByIdAndDelete(
            req.params.id
        );

        if (!deletedIncident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Incident deleted successfully",
            data: deletedIncident
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete incident",
            error: error.message
        });
    }
});
