import React from "react";
import "./AnalyticsWidget.css";

export default function AnalyticsWidget({ habits = [] }) {
  // 1. Calculate Today's Completion Rate
  const completedToday = habits.filter(h => h.completed).length;
  const totalHabits = habits.length;
  const todayRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  // 2. Calculate Highest Current Streak
  const currentStreak = habits.length > 0 
    ? Math.max(...habits.map(h => h.streak || 0)) 
    : 0;
  
  // Progress bar for streak (e.g., progress toward a 30-day goal)
  const streakProgress = Math.min((currentStreak / 30) * 100, 100);

  // 3. Calculate Badges (Achievements)
  // We can count how many "badges" the user would have based on totals
  const totalCheckIns = habits.reduce((acc, h) => acc + (h.completedDays?.length || 0), 0);
  const badgesEarned = Math.floor(totalCheckIns / 5); // 1 badge every 5 completions
  const badgeProgress = (badgesEarned / 10) * 100; // Progress toward 10 badges

  const stats = [
    {
      label: "Today's Progress",
      value: `${todayRate}%`,
      barColor: "#6366f1",
      progress: todayRate
    },
    {
      label: "Longest Current Streak",
      // Uses a ternary operator inside the template literal
      value: `${currentStreak} ${currentStreak === 1 ? "Day" : "Days"}`,
      barColor: "#10b981",
      progress: streakProgress
    },
    {
      label: "Milestones Reached",
      value: `${badgesEarned}/10`,
      barColor: "#f43f5e",
      progress: badgeProgress
    }
  ];

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3>Analytics Overview</h3>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-info-row">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
            <div className="stat-bar-bg">
              <div 
                className="stat-bar-fill" 
                style={{ 
                  width: `${stat.progress}%`, 
                  backgroundColor: stat.barColor 
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}