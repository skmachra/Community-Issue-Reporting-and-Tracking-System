const express = require("express");

const router =
    express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createReport,
    getMyReports,
    getReportById,
} = require("../controllers/reportController");

router.post(
    "/",
    authMiddleware,
    createReport
);

router.get(
    "/mine",
    authMiddleware,
    getMyReports
);

router.get(
    "/:id",
    authMiddleware,
    getReportById
);

module.exports = router;