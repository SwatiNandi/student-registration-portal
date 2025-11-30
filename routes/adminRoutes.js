const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");

router.post("/admin/login", admin.login);
router.post("/admin/logout", admin.logout);
router.get("/admin/students", admin.getStudents);
router.delete("/admin/delete/:id", admin.deleteStudent);

module.exports = router;
