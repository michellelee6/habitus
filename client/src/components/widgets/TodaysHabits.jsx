import React from "react";
import "./TodaysHabits.css";

export default function TodaysHabits({ habits = [], onComplete, onDelete, onOpenModal }) {

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const d = new Date(`1970-01-01T${timeStr}`);
    return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  };

  const getProgressText = (h) => {
    const target = h.target || 1;
    const progress = h.progress || 0;

    if (h.type === "duration") return `${progress}/${target} min`;
    if (h.type === "count") return `${progress}/${target} times`;
    return h.completed ? "Complete" : `${progress}/${target}`;
  };

  const handleDeleteClick = (id, name) => {
    // This now passes the ID and Name up to the Dashboard to trigger the custom Modal
    onDelete(id, name); 
  };

  return (
    <div className="widget-card habits-widget">
      <div className="widget-header">
        <div className="title-group">
          <h3>Your Habits Today</h3>
        </div>
        <button className="add-habit-btn" onClick={onOpenModal}>
            New Habit
        </button>
      </div>

      {/* This wrapper ensures the widget keeps its shape while habits load */}
      <div className="habit-list-container">
        <div className="habit-list">
          {habits.length === 0 ? (
            <p className="empty-state">No habits scheduled for today.</p>
          ) : (
            habits.map((habit) => {
              const habitId = habit._id || habit.id;
              
              return (
                <div
                  key={habitId}
                  className={`habit-row ${habit.completed ? "completed" : ""}`}
                >
                  <div className="habit-main-info">
                    <div className="habit-text-wrapper">
                      <span className="habit-name">{habit.name}</span>
                      {habit.category && (
                        <span className={`category-tag ${habit.category.toLowerCase()}`}>
                          {habit.category}
                        </span>
                      )}
                    </div>

                    <div className="habit-meta">
                      {(habit.frequency || "Daily")} ·{" "}
                      {formatTime(habit.time)} ·{" "}
                      {getProgressText(habit)}
                    </div>
                  </div>

                  <div className="habit-actions">
                    {/* Trash icon with safe ID handling */}
                    <button 
                      className="delete-habit-icon"
                      onClick={() => handleDeleteClick(habitId, habit.name)}
                      aria-label="Delete habit"
                    >
                      🗑️
                    </button>

                    <div className="checkbox-wrapper">
                      <input
                        type="checkbox"
                        id={`habit-${habitId}`}
                        checked={!!habit.completed}
                        onChange={() => onComplete(habitId)} 
                      />
                      <label 
                        htmlFor={`habit-${habitId}`} 
                        className="custom-checkbox"
                      >
                        {habit.completed && "✓"}
                      </label>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}