const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
  },
  // Candidate Profile
  fullName: {
    type: String,
    default: "",
  },
  photo: { type: String, default: "" },
  headline: {
    type: String,
    default: "",
  },
  phone: {
    type: String,
    default: "",
  },
  location: {
    type: String,
    default: "",
  },
  about: {
    type: String,
    default: "",
  },
  skills: {
    type: String,
    default: "",
  },
  education: {
    type: String,
    default: "",
  },
  experience: {
    type: String,
    default: "",
  },
  resume: {
    type: String,
    default: "",
  },
  role: {
    type: String,
    enum: ["candidate", "recruiter"],
    required: true,
  },

  //forget password
  resetPasswordToken: String,
  resetPasswordExpire: Date,
});

module.exports = mongoose.model("User", userSchema);
