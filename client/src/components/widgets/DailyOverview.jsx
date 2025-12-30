import React from "react";
import "./DailyOverview.css";

export default function DailyOverview({ habits = [] }) {
  // 1. Define your category look and feel
  const categoryConfig = {
    health: { color: "#A4ADED", icon: "💧" },
    wellness: { color: "#FCA9C6", icon: "🧘" },
    social: { color: "#F0E8A8", icon: "🤝" },
    productivity: { color: "#97DE9E", icon: "📖" },
    lifestyle: { color: "#FFD3A1", icon: "🏠" },
  };

  // 2. Group habits by category and calculate %
  const categoryData = habits.reduce((acc, habit) => {
    const cat = habit.category?.toLowerCase() || "lifestyle";
    
    if (!acc[cat]) {
      acc[cat] = { total: 0, completed: 0 };
    }
    
    acc[cat].total += 1;
    if (habit.completed) {
      acc[cat].completed += 1;
    }
    
    return acc;
  } , {});

  // 3. Convert grouped data into the stats array format
  const stats = Object.keys(categoryData).map((cat) => {
    const { total, completed } = categoryData[cat];
    const config = categoryConfig[cat] || { color: "#9ca3af", icon: "✨" };
    
    return {
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
      percent: Math.round((completed / total) * 100),
      color: config.color,
      icon: config.icon
    };
  });

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3>Daily Overview</h3>
      </div>

      <div className="circles-container">
        {stats.length === 0 ? (
          <p className="empty-state">No data for today</p>
        ) : (
          stats.map((stat, index) => (
            <div className="stat-item" key={index}>
              <div 
                className="progress-circle" 
                style={{ 
                  background: `conic-gradient(${stat.color} ${stat.percent * 3.6}deg, #f3f4f6 0deg)` 
                }}
              >
                <div className="inner-circle">
                  <span className="stat-icon">{stat.icon}</span>
                </div>
              </div>
              <div className="stat-info">
                <span className="stat-percent">{stat.percent}%</span>
                <span className="stat-label-text">{stat.label}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}