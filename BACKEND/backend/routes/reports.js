const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const {
    createReport,
    getReports,
    getReportById,
    updateReport,
    deleteReport
} = require("../controllers/reportController");

router.post(
    "/",
    authenticateToken,
    upload.single("evidence"),
    createReport
);

router.get("/", authenticateToken, getReports);

router.get("/:id", authenticateToken, getReportById);

router.put("/:id", authenticateToken, updateReport);

router.delete("/:id", authenticateToken, deleteReport);

module.exports = router;
