const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        category: {
            type: String,
            enum: [
                "Garbage",
                "Pothole",
                "Streetlight",
                "Open Manhole",
                "Encroachment",
                "Public Safety",
            ],
            required: true,
        },

        imageUrl: {
            type: String,
            required: true,
        },

        latitude: {
            type: Number,
            required: true,
        },

        longitude: {
            type: Number,
            required: true,
        },

        anonymous: {
            type: Boolean,
            default: false,
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Assigned",
                "In Progress",
                "Resolved",
                "Closed",
                "Rejected",
                "False Report",
                "Spam",
            ],
            default: "Pending",
        },

        escalationLevel: {
            type: Number,
            default: 0,
        },

        supportCount: {
            type: Number,
            default: 0,
        },
        slaDeadline: {
            type: Date,
        },

        isEscalated: {
            type: Boolean,
            default: false,
        },
        ward: {
            type: String,
            default: "",
        },
        visibilityStatus: {
            type: String,
            enum: [
                "Pending Review",
                "Approved",
                "Rejected",
            ],
            default: "Pending Review",
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Report",
    reportSchema
);