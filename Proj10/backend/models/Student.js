import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  grade: Number
});

export default mongoose.model('Student', studentSchema);