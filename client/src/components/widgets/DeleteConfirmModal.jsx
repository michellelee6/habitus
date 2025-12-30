import React from "react";
import "./DeleteConfirmModal.css";

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, habitName }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content delete-modal" onClick={(e) => e.stopPropagation()}>
        <div className="delete-icon-circle">🗑️</div>
        <h2>Remove Habit?</h2>
        <p>
          Are you sure you want to delete <strong>"{habitName}"</strong>? 
          This action cannot be undone and your streak will be lost.
        </p>
        
        <div className="delete-modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="confirm-delete-btn" onClick={onConfirm}>
            Delete Habit
          </button>
        </div>
      </div>
    </div>
  );
}