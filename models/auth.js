"use strict";

// User Module
module.exports = {
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin"],
  },

  status: {
    type: String,
    default: "inActive",
    enum: ["active", "inActive"],
  },
  userName: {
    type: String,
    lowercase: true,
    trim: true,
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
    // unique: true
  },

  password: String,
  expiryTime: String,
  otp: String,
  isVerified: {
    type: Boolean,
    default: false,
  },

  token: String,

  profile: {
    name: {
      type: String,
      lowercase: true,
      trim: true,
    },
  },
};
