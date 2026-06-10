const cron = require(
    "node-cron"
);

const Report = require(
    "../models/Report"
);

const ReportUpdate = require(
    "../models/ReportUpdate"
);

const startEscalationJob =
    () => {
        cron.schedule(
            "0 * * * *",
            async () => {
                const now =
                    new Date();

                const reports =
                    await Report.find(
                        {
                            status: {
                                $nin: [
                                    "Resolved",
                                    "Closed",
                                ],
                            },

                            slaDeadline:
                                {
                                    $lt: now,
                                },
                        }
                    );

                for (const report of reports) {
                    if (
                        report.escalationLevel >=
                        3
                    )
                        continue;

                    report.escalationLevel +=
                        1;

                    report.isEscalated = true;

                    await report.save();

                    await ReportUpdate.create(
                        {
                            reportId:
                                report._id,

                            status:
                                "Escalated",

                            note: `Escalation Level ${report.escalationLevel}`,
                        }
                    );
                }

                console.log(
                    "SLA Escalation Check Complete"
                );
            }
        );
    };

module.exports =
    startEscalationJob;