"use strict";

module.exports = {
  name: {
    type: String,
    lowercase: true,
  },
  isRecommend: {
    type: Boolean,
    default: false,
  },
  active: {
    type: Boolean,
    default: true,
  },
  openingTime: String,
  group: {
    type: Number,
    default: 1
  },
  table: {
    type: String,
    lowercase: true,
    default: 'table2'
  },
  sequence: {
    type: Number,
    default: 1
  }
};
