require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { log } = require("util");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

// Connect DB and start server only after success
connectDB().then(() => {
  const PORT = process.env.PORT || 8000;

  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
});

// Middleware
app.use(express.json());

// CORS (Restricted to frontend URL)
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Routes
app.get("/ping", (req, res) => {
  res.send("Backend API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/reports", reportRoutes);

// Static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));