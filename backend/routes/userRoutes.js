const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getUsers, getUserById } = require("../controllers/userController");

const router = express.Router();

// User Management Routes
router.get("/", protect, adminOnly, getUsers); //Get all users (admin only)
router.get("/:id", protect, adminOnly, getUserById); //Get a specific user

module.exports = router;