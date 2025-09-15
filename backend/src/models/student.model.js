// backend/models/student.model.js
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const studentSchema = new Schema(
  {
    name: { type: String, required: true },
    college: { type: String, required: true },
    applicationNo: { type: String, required: true, unique: true },
    //... add all other fields from your project description
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
