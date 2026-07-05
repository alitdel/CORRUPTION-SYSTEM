const db = require("../config/db");

// Dashboard Statistics
exports.getDashboardStats = (req, res) => {

    const sql = `
    SELECT
        (SELECT COUNT(*) FROM users) AS totalUsers,
        (SELECT COUNT(*) FROM reports) AS totalReports,
        (SELECT COUNT(*) FROM reports WHERE status='Pending') AS pendingReports,
        (SELECT COUNT(*) FROM reports WHERE status='Approved') AS approvedReports,
        (SELECT COUNT(*) FROM reports WHERE status='Rejected') AS rejectedReports
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);

        res.json(results[0]);
    });
};

// Get All Users
exports.getAllUsers = (req, res) => {

    db.query(
        "SELECT id, fullname, email, phone, role, created_at FROM users",
        (err, results) => {
            if (err) return res.status(500).json(err);

            res.json(results);
        }
    );
};

// Get All Reports
exports.getAllReports = (req, res) => {

    const sql = `
    SELECT
        reports.*,
        users.fullname,
        users.email,
        categories.category_name
    FROM reports
    JOIN users ON reports.user_id = users.id
    JOIN categories ON reports.category_id = categories.id
    ORDER BY reports.created_at DESC
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);

        res.json(results);
    });
};

// Approve Report
exports.approveReport = (req, res) => {

    db.query(
        "UPDATE reports SET status='Approved' WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Report approved successfully."
            });
        }
    );
};

// Reject Report
exports.rejectReport = (req, res) => {

    db.query(
        "UPDATE reports SET status='Rejected' WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Report rejected successfully."
            });
        }
    );
};

// Delete Report
exports.deleteReport = (req, res) => {

    db.query(
        "DELETE FROM reports WHERE id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Report deleted successfully."
            });
        }
    );
};
