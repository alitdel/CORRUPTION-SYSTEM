const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getDashboardStats,
    getAllUsers,
    getAllReports,
    approveReport,
    rejectReport,
    deleteReport
} = require("../controllers/adminController");

router.get("/dashboard", authenticateToken, adminMiddleware, getDashboardStats);

router.get("/users", authenticateToken, adminMiddleware, getAllUsers);

router.get("/reports", authenticateToken, adminMiddleware, getAllReports);

router.put("/approve/:id", authenticateToken, adminMiddleware, approveReport);

router.put("/reject/:id", authenticateToken, adminMiddleware, rejectReport);

router.delete("/report/:id", authenticateToken, adminMiddleware, deleteReport);

module.exports = router;
