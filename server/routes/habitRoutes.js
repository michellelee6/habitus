const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// Create a new habit
router.post("/", async (req, res) => {
  try {
    const habit = new Habit({
      name: req.body.name,
      category: req.body.category,
      frequency: req.body.frequency || "Daily",
      time: req.body.time,
      type: req.body.type || "simple",
      target: req.body.target || 1
    });

    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Get all habits
router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find();
    const today = new Date().toLocaleDateString('en-CA');

    const habitsWithStatus = habits.map(h => {
      // --- REUSE YOUR STREAK LOGIC HERE ---
      let streak = 0;
      let checkDate = new Date();
      while (true) {
        const dateString = checkDate.toLocaleDateString('en-CA');
        if (h.completedDays.includes(dateString)) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }

      return {
        ...h.toObject(),
        completed: h.completedDays.includes(today),
        streak: streak // Now streak is sent to Analytics
      };
    });

    res.json(habitsWithStatus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark habit as done for today
router.patch("/:id/done", async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id);
    if (!habit) return res.status(404).json({ message: "Habit not found" });

    // --- SAFETY CHECK ---
    // If completedDays doesn't exist, create it as an empty array
    if (!habit.completedDays) {
      habit.completedDays = [];
    }

    const today = new Date().toLocaleDateString('en-CA'); 

    // --- TOGGLE LOGIC ---
    if (habit.completedDays.includes(today)) {
      habit.completedDays = habit.completedDays.filter(day => day !== today);
    } else {
      habit.completedDays.push(today);
    }

    // Mark the field as modified so Mongoose knows to save the array change
    habit.markModified('completedDays'); 
    await habit.save();

    // --- STREAK CALCULATION (Simplified for safety) ---
    let streak = 0;
    let checkDate = new Date();
    
    while (true) {
      const dateString = checkDate.toLocaleDateString('en-CA');
      if (habit.completedDays.includes(dateString)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    res.json({
      ...habit.toObject(),
      completed: habit.completedDays.includes(today),
      streak: streak
    });

  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// Delete a habit
router.delete("/:id", async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    
    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.json({ message: "Habit deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
