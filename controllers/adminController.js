const Admin = require("../models/Admin");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

// Create default admin if not exists
(async () => {
  let admin = await Admin.findOne({ username: "admin" });
  if (!admin) {
    let hashed = await bcrypt.hash("admin123", 10);
    await Admin.create({ username: "admin", password: hashed });
    console.log("Default admin created: admin / admin123");
  }
})();

exports.login = async (req, res) => {
  let admin = await Admin.findOne({ username: req.body.username });
  if (!admin) return res.status(400).json({ message: "Invalid admin" });

  let ok = await bcrypt.compare(req.body.password, admin.password);
  if (!ok) return res.status(400).json({ message: "Wrong password" });

  req.session.admin = true;
  res.json({ message: "Admin login successful!" });
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.json({ message: "Admin logged out" }));
};

exports.getStudents = async (req, res) => {
  if (!req.session.admin) return res.status(403).json({ message: "Unauthorized" });

  const students = await Student.find().select("-password");
  res.json(students);
};

exports.deleteStudent = async (req, res) => {
  if (!req.session.admin) return res.status(403).json({ message: "Unauthorized" });

  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
