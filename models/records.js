"use strict";
const mongoose = require("mongoose");

module.exports = {
  result: Number,
  gameId: {
    type: mongoose.Schema.ObjectId,
    ref: "game",
  },
  date: Date,
};
