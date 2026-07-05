const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../../backend/config/db");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const [users] = await db.promise().query(
      "SELECT user_id, fullname, full_name, email, password, role FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = users[0];
    const storedHash = user.password;
    const isPasswordValid = await bcrypt.compare(password, storedHash);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.user_id, email: user.email, role: user.role || "user" },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.user_id,
        name: user.fullname || user.full_name || user.email,
        email: user.email,
        role: user.role || "user",
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

router.post("/register", async (req, res) => {
  const { fullName, email, password, phone, role = "citizen" } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const [columns] = await db.promise().query(
      "SELECT COLUMN_NAME FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = 'users'"
    );
    const columnNames = columns.map((col) => col.COLUMN_NAME);

    if (!columnNames.includes("email")) {
      await db.promise().query("ALTER TABLE users ADD COLUMN email VARCHAR(100) NULL");
    }

    const normalizedRole = role === "admin" ? "admin" : "user";
    const [existingUsers] = await db.promise().query(
      columnNames.includes("email")
        ? "SELECT user_id FROM users WHERE email = ?"
        : "SELECT user_id FROM users WHERE fullname = ? OR full_name = ?",
      columnNames.includes("email") ? [email] : [fullName || "", fullName || ""]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const insertFields = ["password", "phone", "role"];
    const insertValues = [hashedPassword, phone || null, normalizedRole];

    if (columnNames.includes("email")) {
      insertFields.push("email");
      insertValues.push(email);
    }

    if (columnNames.includes("fullname")) {
      insertFields.push("fullname");
      insertValues.push(fullName || "");
    } else if (columnNames.includes("full_name")) {
      insertFields.push("full_name");
      insertValues.push(fullName || "");
    }

    const insertQuery = `INSERT INTO users (${insertFields.join(", ")}) VALUES (${insertFields.map(() => "?").join(", ")})`;
    const [result] = await db.promise().query(insertQuery, insertValues);

    res.status(201).json({
      message: "User registered successfully",
      user: { id: result.insertId, email, role: normalizedRole },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

module.exports = router;
