
const mongoose = require('mongoose');

// Create Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    }
});

// Create Student Model
const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
