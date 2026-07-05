const db = require("../config/db");

// Create Report
exports.createReport = (req, res) => {

    const {
        title,
        description,
        district,
        category_id
    } = req.body;

    const evidence = req.file ? req.file.filename : null;

    const user_id = req.user.id;

    const sql = `
        INSERT INTO reports
        (title, description, district, evidence, category_id, user_id)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            description,
            district,
            evidence,
            category_id,
            user_id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Report submitted successfully"
            });
        }
    );
};

// Get All Reports
exports.getReports = (req, res) => {
    db.query("SELECT * FROM reports", (err, results) => {
        if (err) return res.status(500).json(err);

        res.json(results);
    });
};

// Get One Report
exports.getReportById = (req, res) => {
    db.query(
        "SELECT * FROM reports WHERE report_id=?",
        [req.params.id],
        (err, results) => {
            if (err) return res.status(500).json(err);

            if (results.length === 0) {
                return res.status(404).json({
                    message: "Report not found"
                });
            }

            res.json(results[0]);
        }
    );
};

// Update Report
exports.updateReport = (req, res) => {
    const { title, description, district } = req.body;

    const sql = `
        UPDATE reports
        SET title=?, description=?, district=?
        WHERE report_id=?
    `;

    db.query(
        sql,
        [title, description, district, req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Report updated successfully"
            });
        }
    );
};

// Delete Report
exports.deleteReport = (req, res) => {
    db.query(
        "DELETE FROM reports WHERE report_id=?",
        [req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Report deleted successfully"
            });
        }
    );
};
