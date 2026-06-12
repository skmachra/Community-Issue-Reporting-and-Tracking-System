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
        const wardStats = {};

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
        reports.forEach(
    (report) => {
        const ward =
            report.ward ||
            "Unassigned";

        if (
            !wardStats[ward]
        ) {
            wardStats[ward] = {
                total: 0,
                resolved: 0,
            };
        }

        wardStats[ward]
            .total++;

        if (
            report.status ===
            "Resolved"
        ) {
            wardStats[
                ward
            ].resolved++;
        }
    }
);
const wardPerformance =
    Object.entries(
        wardStats
    ).map(
        ([ward, data]) => ({
            ward,

            total:
                data.total,

            resolved:
                data.resolved,

            rate:
                Math.round(
                    (data.resolved /
                        data.total) *
                        100
                ) || 0,
        })
    );

        res.json({
            total,
            resolved,
            pending,
            escalated,
            categories,
            reports,
            wardPerformance,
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