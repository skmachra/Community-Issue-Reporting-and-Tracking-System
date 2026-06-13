const Report = require("../models/Report");
const ReportUpdate = require("../models/ReportUpdate");

const getAllReports = async (
    req,
    res
) => {
    try {
        const filter = {};

        if (req.query.category) {
            filter.category =
                req.query.category;
        }

        if (req.query.status) {
            filter.status =
                req.query.status;
        }

        const reports =
            await Report.find(filter)
                .populate(
                    "createdBy",
                    "name email"
                )
                .sort({
                    createdAt: -1,
                });

        res.json(reports);
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};

const updateReportStatus =
    async (req, res) => {
        try {
            const {
                status,
                note,
                proofImage,
                ward,
                visibilityStatus,
            } = req.body;

            const report =
                await Report.findById(
                    req.params.id
                );

            if (!report) {
                return res
                    .status(
                        404
                    )
                    .json({
                        message:
                            "Report not found",
                    });
            }

            report.status =
                status;

            report.ward = ward;
            report.visibilityStatus = visibilityStatus;

            await report.save();

            await ReportUpdate.create(
                {
                    reportId:
                        report._id,

                    status,

                    note,

                    proofImage,

                    updatedBy:
                        req.user.id,
                }
            );

            res.json({
                message:
                    "Updated successfully",
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

module.exports = {
    getAllReports,
    updateReportStatus,
};