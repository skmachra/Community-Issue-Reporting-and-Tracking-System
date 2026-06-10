const Report = require("../models/Report");
const ReportUpdate = require("../models/ReportUpdate");
const getSLADeadline = require("../utils/getSLADeadline");

const calculateDistance = require("../utils/calculateDistance");
const createReport = async (
    req,
    res
) => {
    try {
        const {
            title,
            description,
            category,
            imageUrl,
            latitude,
            longitude,
            anonymous,
        } = req.body;

        const weekAgo =
            new Date();

        weekAgo.setDate(
            weekAgo.getDate() - 7
        );

        const candidates =
            await Report.find({
                category,
                createdAt: {
                    $gte:
                        weekAgo,
                },
            });

        const duplicate =
            candidates.find(
                (report) => {
                    const distance =
                        calculateDistance(
                            latitude,
                            longitude,
                            report.latitude,
                            report.longitude
                        );

                    return (
                        distance <=
                        50
                    );
                }
            );

        if (duplicate) {
            duplicate.supportCount += 1;

            await duplicate.save();

            return res.json({
                duplicate:
                    true,

                message:
                    "Existing issue supported",

                reportId:
                    duplicate._id,
            });
        }

        const report =
            await Report.create({
                title,
                description,
                category,
                imageUrl,
                latitude,
                longitude,
                anonymous,

                slaDeadline:
                    getSLADeadline(
                        category
                    ),

                createdBy:
                    req.user.id,
            });

        await ReportUpdate.create(
            {
                reportId:
                    report._id,

                status:
                    "Pending",

                note:
                    "Complaint created",

                updatedBy:
                    req.user.id,
            }
        );

        res.status(201).json(
            report
        );
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};

const getMyReports = async (req, res) => {
    try {
        const reports = await Report.find({
            createdBy: req.user.id,
        }).sort({
            createdAt: -1,
        });

        res.json(reports);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getReportById = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found",
            });
        }

        const updates = await ReportUpdate.find({
            reportId: report._id,
        }).sort({
            createdAt: 1,
        });

        res.json({
            report,
            updates,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createReport,
    getMyReports,
    getReportById,
};
