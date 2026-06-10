const Report = require("../models/Report");

const getDashboardData = async (
    req,
    res
) => {
    try {
        const reports =
            await Report.find();

        const total =
            reports.length;

        const resolved =
            reports.filter(
                (r) =>
                    r.status ===
                    "Resolved"
            ).length;

        const pending =
            reports.filter(
                (r) =>
                    r.status ===
                        "Pending" ||
                    r.status ===
                        "Assigned" ||
                    r.status ===
                        "In Progress"
            ).length;

        const escalated =
            reports.filter(
                (r) =>
                    r.escalationLevel >
                    0
            ).length;

        const categories =
            {};

        reports.forEach(
            (report) => {
                categories[
                    report
                        .category
                ] =
                    (categories[
                        report
                            .category
                    ] || 0) + 1;
            }
        );

        res.json({
            total,
            resolved,
            pending,
            escalated,
            categories,
            reports,
        });
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};

module.exports = {
    getDashboardData,
};