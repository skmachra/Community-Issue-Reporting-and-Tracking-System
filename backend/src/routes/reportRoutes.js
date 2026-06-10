const express = require("express");

const router =
    express.Router();

const {
    createReport,
    getMyReports,
} = require("../controllers/reportController");

const authMiddleware = require("../middleware/authMiddleware");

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

module.exports = router;