// controllers/studentController.js
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

/**
 * Register a new student
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, courses } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }

    let exist = await Student.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      email,
      password: hashedPassword,
      courses: courses ? courses.split(",").map(c => c.trim()) : []
    });

    await student.save();
    res.status(201).json({ message: "Registered successfully!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * Login student
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password." });
    }

    // Save student session
    req.session.studentId = student._id;

    res.json({ message: "Login successful!" });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * Logout
 */
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out!" });
  });
};

/**
 * Get All Students
 */
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().select("-password");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

/**
 * Get Profile of Logged in Student
 */
exports.getProfile = async (req, res) => {
  try {
    const id = req.session.studentId;

    if (!id) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const student = await Student.findById(id).select("-password");
    res.json(student);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
