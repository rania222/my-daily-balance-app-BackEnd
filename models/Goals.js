const mongoose = require("mongoose");

const SubtaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

const WeeklyReminderSchema = new mongoose.Schema({
  weekNumber: { type: Number, required: true },
  note: { type: String, required: true },
});

const MonthlyGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    progress: {
      type: Number,
      default: 0, 
    },

    subtasks: [SubtaskSchema],

    weeklyReminders: [WeeklyReminderSchema],

    
    monthlyReview: {
      achieved: { type: Boolean, default: false },
      notes: { type: String, default: "" },
      rating: { type: Number, min: 1, max: 5, default: null },
    },

    month: {
      type: String,
      required: true, 
    
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MonthlyGoal", MonthlyGoalSchema);