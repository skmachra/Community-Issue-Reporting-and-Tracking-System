const express = require("express");

const router =
    express.Router();

const {
    getDashboardData,
} = require("../controllers/publicController");

router.get(
    "/dashboard",
    getDashboardData
);

module.exports = router;