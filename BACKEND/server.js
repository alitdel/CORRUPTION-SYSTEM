require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./backend/config/db");
const authRoutes = require("./controllers/routes/authRoutes");
const reportRoutes = require("./backend/routes/reports");
const adminRoutes = require("./backend/routes/admin");

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const port = process.env.port || 5000;

app.get("/", (req, res) => {
  res.send("corruption information system API is running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/admin", adminRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
