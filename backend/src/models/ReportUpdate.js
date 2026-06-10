const mongoose = require("mongoose");

const reportUpdateSchema = new mongoose.Schema(
    {
        reportId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Report",
            required: true,
        },

        status: {
            type: String,
            required: true,
        },

        note: {
            type: String,
            default: "",
        },

        proofImage: {
            type: String,
            default: "",
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "ReportUpdate",
    reportUpdateSchema
);