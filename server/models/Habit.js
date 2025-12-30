const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema({
  name: { type: String, required: true },

  category: { type: String, default: "General" },

  frequency: {
    type: String,
    enum: ["Daily", "Weekly", "Custom"],
    default: "Daily"
  },

  time: { type: String }, // "08:00" or "18:30"

  type: {
    type: String,
    enum: ["count", "duration", "simple"],
    default: "simple"
  },

  target: { type: Number, default: 1 },   // 3 times, 30 minutes, etc.
  progress: { type: Number, default: 0 }, // resets daily

  completed: { type: Boolean, default: false },

  completedDays: {
    type: [String],
    default: [] // This ensures new habits always have an empty array, not 'undefined'
  },

  createdAt: { type: Date, default: Date.now },

  // store progress history by date
  history: {
    type: Map,
    of: {
      progress: Number,
      completed: Boolean
    },
    default: {}
  }
});

module.exports = mongoose.model("Habit", habitSchema);
