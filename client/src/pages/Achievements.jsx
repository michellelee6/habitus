// src/pages/Achievements.jsx
import { useState, useEffect } from "react";
import axios from "axios";

export default function Achievements() {
  const [habits, setHabits] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/habits")
      .then(res => {
        setHabits(res.data);
        calculateStreak(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  const calculateStreak = (habits) => {
    const today = new Date();
    const last30Days = Array.from({ length: 30 }).map((_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (29 - i));
      return date.toISOString().split("T")[0];
    });

    let longestStreak = 0;
    let currentStreak = 0;

    for (let i = last30Days.length - 1; i >= 0; i--) {
      const date = last30Days[i];
      const anyCompleted = habits.some(h => h.completedDays.includes(date));
      if (anyCompleted) {
        currentStreak++;
        if (currentStreak > longestStreak) longestStreak = currentStreak;
      } else {
        currentStreak = 0;
      }
    }

    setStreak(longestStreak);
  };

  const badges = [
    {
      name: "Consistency",
      description: `Longest streak of ${streak} day(s)`,
      earned: streak >= 3
    },
    {
      name: "Hydration Hero",
      description: "Completed 'Drink Water' habit at least 10 times",
      earned: habits.some(h => h.name.toLowerCase() === "drink water" && h.completedDays.length >= 10)
    },
    {
      name: "Early Bird",
      description: "Completed 'Wake up early' habit at least 5 times",
      earned: habits.some(h => h.name.toLowerCase() === "wake up early" && h.completedDays.length >= 5)
    }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Achievements</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {badges.map((badge, index) => (
          <div key={index} style={{
            border: "2px solid #888",
            padding: "15px",
            borderRadius: "10px",
            width: "200px",
            backgroundColor: badge.earned ? "#d4edda" : "#f8d7da"
          }}>
            <h3>{badge.name}</h3>
            <p>{badge.description}</p>
            <strong>{badge.earned ? "Earned ✅" : "Locked 🔒"}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
