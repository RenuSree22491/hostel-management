// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ================= APP =================
const app = express();
const PORT = process.env.PORT || 3000;

// ================= MIDDLEWARE =================
app.use(cors());                 // ⭐ CORS FIX (VERY IMPORTANT)
app.use(express.json());

// ================= MONGODB CONNECTION =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ================= SCHEMA & MODEL =================
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String,
});

const Student = mongoose.model("Student", studentSchema);

// ================= ROUTES =================

// Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// GET all students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// ADD a student
app.post("/students", async (req, res) => {
  const { name, age, department } = req.body;

  const newStudent = new Student({
    name,
    age,
    department,
  });

  await newStudent.save();
  res.json(newStudent);
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
