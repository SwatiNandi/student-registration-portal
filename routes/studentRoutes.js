// routes/studentRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");

// Register
router.post("/api/register", controller.register);

// Login
router.post("/api/login", controller.login);

// Logout
router.post("/api/logout", controller.logout);

// Get all students
router.get("/api/students", controller.getStudents);

// Get logged-in student profile
router.get("/api/profile", controller.getProfile);

module.exports = router;
