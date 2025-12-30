import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Set userName as a state so React re-renders when it changes
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "Guest User");

  // 2. Initial derived state for initials
  const userInitials = userName
    .split(" ")
    .filter((n) => n.length > 0)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const isActive = (path) => location.pathname === path;

  // 3. Listen for changes in localStorage
  useEffect(() => {
    const handleNameChange = () => {
      setUserName(localStorage.getItem("userName") || "Guest User");
    };

    window.addEventListener("userNameUpdated", handleNameChange);

    return () => {
      window.removeEventListener("userNameUpdated", handleNameChange);
    };
  }, []);

  // 4. Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("theme");
    setShowUserMenu(false);
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">H</div>
        <h2 className="logo-text">Habitus</h2>
      </div>

      <p className="nav-label">Main Menu</p>
      
      <nav className="nav-menu">
        <Link to="/dashboard" className={`nav-item ${isActive("/dashboard") ? "active" : ""}`}>
          <span>Dashboard</span>
        </Link>
        <Link to="/analytics" className={`nav-item ${isActive("/analytics") ? "active" : ""}`}>
          <span>Analytics</span>
        </Link>
        <Link to="/myProfile" className={`nav-item ${isActive("/myProfile") ? "active" : ""}`}>
          <span>My Profile</span>
        </Link>
      </nav>

      <div className="sidebar-footer" ref={menuRef}>
        {showUserMenu && (
          <div className="user-dropdown-menu">
            <button className="logout-btn" onClick={handleLogout}>
               Sign Out
            </button>
          </div>
        )}
        
        <div 
          className={`sidebar-user ${showUserMenu ? "active" : ""}`} 
          onClick={() => setShowUserMenu(!showUserMenu)}
        >
          <div className="user-avatar">{userInitials}</div>
          <div className="user-info">
            <span className="user-name">{userName}</span>
          </div>
          <span className="menu-arrow">{showUserMenu ? "⌄" : "⌃"}</span>
        </div>
      </div>
    </aside>
  );
}