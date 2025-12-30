import React, { useState } from "react";
import "./CalendarWidget.css";

export default function CalendarWidget({ habits = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeTooltip, setActiveTooltip] = useState(null); // Stores day number

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString("default", { month: "long" });

  // Get habits completed on a specific day
  const getHabitsForDay = (day) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      .toLocaleDateString("en-CA");
    return habits.filter(h => h.completedDays?.includes(dateStr));
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="widget-card calendar-card">
      <div className="calendar-header">
        <h4>{monthName}</h4>
        <div className="cal-btns">
          <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}>{"<"}</button>
          <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}>{">"}</button>
        </div>
      </div>

      <div className="calendar-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map(d => <div key={d} className="weekday-label">{d}</div>)}
        
        {Array(firstDayOfMonth).fill(null).map((_, i) => <div key={i} className="calendar-day empty"></div>)}

        {days.map(day => {
          const completedList = getHabitsForDay(day);
          const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();
          
          return (
            <div 
              key={day} 
              className={`calendar-day-wrapper`}
              onMouseEnter={() => setActiveTooltip(day)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              <div className={`calendar-day ${completedList.length > 0 ? "completed" : ""} ${isToday ? "today" : ""}`}>
                {day}
              </div>

              {/* THE POPUP SUMMARY */}
              {activeTooltip === day && completedList.length > 0 && (
                <div className="calendar-popup">
                  <p className="popup-title">Completed:</p>
                  <ul>
                    {completedList.map(h => (
                      <li key={h._id}> {h.name}</li>
                    ))}
                  </ul>
                  <div className="popup-arrow"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}