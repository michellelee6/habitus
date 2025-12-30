import React from "react";
import "./RemindersWidget.css";

export default function RemindersWidget() {
  // Mock data for now - later you can filter habits by upcoming time
  const reminders = [
    {
      id: 1,
      task: "Read 10 pages",
      time: "7:00 PM",
      color: "#a855f7",
    },
    {
      id: 2,
      task: "30 min workout",
      time: "8:00 PM",
      color: "#ec4899",
    },
    {
      id: 3,
      task: "Water reminder",
      time: "9:00 PM",
      color: "#3b82f6",
    },
  ];

  return (
    <div className="widget-card">
      <div className="widget-header">
        <h3>Upcoming Reminders</h3>
        <button className="text-btn">View all</button>
      </div>

      <div className="reminders-list">
        {reminders.map((item) => (
          <div key={item.id} className="reminder-item">
 
            <div className="reminder-info">
              <span className="reminder-task">{item.task}</span>
              <span className="reminder-time">{item.time}</span>
            </div>
            <Bell size={14} className="bell-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}