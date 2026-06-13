const Report = require("../models/Report");
const ReportUpdate = require("../models/ReportUpdate");

const getDashboardData = async (req, res) => {
    try {
        const reports = await Report.find({
            visibilityStatus: "Approved",
        });

        const total = reports.length;

        const resolved = reports.filter((r) => r.status === "Resolved").length;

        const pending = reports.filter(
            (r) =>
                r.status === "Pending" ||
                r.status === "Assigned" ||
                r.status === "In Progress",
        ).length;

        const escalated = reports.filter((r) => r.escalationLevel > 0).length;

        const categories = {};
        const wardStats = {};

        reports.forEach((report) => {
            categories[report.category] = (categories[report.category] || 0) + 1;
        });
        reports.forEach((report) => {
            const ward = report.ward || "Unassigned";

            if (!wardStats[ward]) {
                wardStats[ward] = {
                    total: 0,
                    resolved: 0,
                };
            }

            wardStats[ward].total++;

            if (report.status === "Resolved") {
                wardStats[ward].resolved++;
            }
        });
        const wardPerformance = Object.entries(wardStats).map(([ward, data]) => ({
            ward,

            total: data.total,

            resolved: data.resolved,

            rate: Math.round((data.resolved / data.total) * 100) || 0,
        }));
        const resolvedReports = reports.filter(
            (report) => report.status === "Resolved",
        );

        const recentResolved = [];

        for (const report of resolvedReports) {
            const proofUpdate = await ReportUpdate.findOne({
                reportId: report._id,
                proofImage: {
                    $exists: true,
                    $ne: "",
                },
            }).sort({
                createdAt: -1,
            });

            if (proofUpdate) {
                recentResolved.push({
                    _id: report._id,
                    title: report.title,
                    category: report.category,
                    imageUrl: report.imageUrl,
                    proofImage: proofUpdate.proofImage,
                });
            }
        }

        recentResolved.sort(() => 0.5 - Math.random());

        const recentResolvedLimited = recentResolved.slice(0, 6);
        res.json({
            total,
            resolved,
            pending,
            escalated,
            categories,
            reports,
            wardPerformance,
            recentResolved: recentResolvedLimited,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    getDashboardData,
};
