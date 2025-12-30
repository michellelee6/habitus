import React, { useState } from "react";
import axios from "axios";
import "./AddHabitModal.css";

export default function AddHabitModal({ isOpen, onClose, onHabitAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Health",
    time: "08:00",
    frequency: "Daily",
  });

  if (!isOpen) return null;

  // This helper function maps categories to the colors we defined in CSS
  const getCategoryColor = (cat) => {
    switch (cat.toLowerCase()) {
      case "health": return "#4338ca";
      case "wellness": return "#10b981";
      case "social": return "#ec4899";
      case "productivity": return "#f59e0b";
      case "lifestyle": return "#6366f1";
      default: return "#9ca3af";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/habits", formData);
      onHabitAdded(res.data);
      onClose();
      setFormData({ name: "", category: "Health", time: "08:00", frequency: "Daily" });
    } catch (err) {
      console.error("Error adding habit:", err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Create New Habit</h3>
          {/* Visual preview of the selected color */}
          <div 
            className="category-dot" 
            style={{ backgroundColor: getCategoryColor(formData.category) }}
          ></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Habit Name</label>
            <input 
              type="text" 
              placeholder="e.g. Morning Yoga" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select 
                value={formData.category}
                className={`select-${formData.category.toLowerCase()}`}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Health">Health</option>
                <option value="Wellness">Wellness</option>
                <option value="Social">Social</option>
                <option value="Productivity">Productivity</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>
            <div className="form-group">
              <label>Time</label>
              <input 
                type="time" 
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="save-btn">Create Habit</button>
          </div>
        </form>
      </div>
    </div>
  );
}