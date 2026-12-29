const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const Student = require('./models/Student');

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Error:", error.message);
});

// Home API
app.get('/', (req, res) => {
    res.send("Student Management System Running!");
});

// Add Student API
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: "Student added successfully!",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// GET student by ID
// Display all students in browser
// GET all studentsn
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// GET student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully!",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully!",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
