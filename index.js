const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// 👇 VERY IMPORTANT (without this POST will fail)
app.use(express.json());
app.use(express.static("public"));


// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/hostel_db")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String,
});

// Student Model
const Student = mongoose.model("Student", studentSchema);

// TEST route (to check server)
app.get("/", (req, res) => {
  res.send("Server is running");
});

// CREATE student (POST)
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all students
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// UPDATE student
app.put("/students/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
