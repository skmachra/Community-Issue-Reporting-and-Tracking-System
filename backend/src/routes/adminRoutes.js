const express = require("express");

const router =
    express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getAllReports,
    updateReportStatus,
} = require("../controllers/adminController");

router.get(
    "/reports",
    authMiddleware,
    adminMiddleware,
    getAllReports
);

router.put(
    "/reports/:id",
    authMiddleware,
    adminMiddleware,
    updateReportStatus
);

module.exports = router;