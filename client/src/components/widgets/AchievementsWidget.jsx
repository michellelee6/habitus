import React, { useState } from "react";
import "./AchievementsWidget.css";

export default function AchievementsWidget({ habits = [] }) {
  const [showModal, setShowModal] = useState(false);

  // Stats calculation
  const totalCompleted = habits.reduce((acc, h) => acc + (h.completedDays?.length || 0), 0);
  const highestStreak = Math.max(...habits.map(h => h.streak || 0), 0);

  const badges = [
    {
      id: "consistency",
      name: "Consistency Champ",
      description: "Complete 10 total habits",
      icon: "🎯",
      current: totalCompleted,
      goal: 10,
      unlocked: totalCompleted >= 10,
      color: "#6366f1"
    },
    {
      id: "streak",
      name: "7-Day Streak",
      description: "Hit a week-long streak",
      icon: "🔥",
      current: highestStreak,
      goal: 7,
      unlocked: highestStreak >= 7,
      color: "#f59e0b"
    },
    {
      id: "earlybird",
      name: "Early Riser",
      description: "Complete a habit before 9 AM",
      icon: "🌅",
      // Simple binary progress for this specific logic
      current: habits.some(h => h.completed && h.time < "09:00") ? 1 : 0,
      goal: 1,
      unlocked: habits.some(h => h.completed && h.time < "09:00"),
      color: "#a855f7"
    }
  ];

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3>Achievements</h3>
        <button className="view-all-btn" onClick={() => setShowModal(true)}>View all</button>
      </div>

      <div className="badges-grid">
        {badges.slice(0, 3).map((badge) => (
          <div key={badge.id} className={`badge-item ${badge.unlocked ? "unlocked" : "locked"}`}>
            <div 
              className="badge-icon-circle"
              style={{ backgroundColor: badge.unlocked ? `${badge.color}15` : "#f3f4f6" }}
            >
              <span className="badge-emoji">{badge.icon}</span>
            </div>
            <p className="badge-name">{badge.name}</p>
          </div>
        ))}
      </div>

      {/* --- Detailed Progress Modal --- */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Milestone Progress</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              {badges.map((badge) => {
                const progressPercent = Math.min((badge.current / badge.goal) * 100, 100);
                return (
                  <div key={badge.id} className="detailed-badge-row">
                    <span className="modal-badge-emoji">{badge.icon}</span>
                    <div className="modal-badge-info">
                      <div className="modal-badge-text">
                        <span className="modal-badge-name">{badge.name}</span>
                        <span className="modal-badge-status">
                          {badge.current} / {badge.goal}
                        </span>
                      </div>
                      <div className="progress-bar-container">
                        <div 
                          className="progress-bar-fill" 
                          style={{ 
                            width: `${progressPercent}%`, 
                            backgroundColor: badge.unlocked ? badge.color : "#d1d5db" 
                          }}
                        ></div>
                      </div>
                      <p className="modal-badge-desc">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}