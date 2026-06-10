const Report = require("../models/Report");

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

        const report =
            await Report.create({
                title,
                description,
                category,
                imageUrl,
                latitude,
                longitude,
                anonymous,
                createdBy:
                    req.user.id,
            });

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

const getMyReports =
    async (req, res) => {
        try {
            const reports =
                await Report.find({
                    createdBy:
                        req.user.id,
                }).sort({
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

module.exports = {
    createReport,
    getMyReports,
};