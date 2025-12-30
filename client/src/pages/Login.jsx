import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (name.trim()) {
      // Save name to localStorage for global access
      localStorage.setItem("userName", name);
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">H</div>
        <h1>Welcome to Habitus</h1>
        <p>Start your journey to better routines.</p>
        
        <form onSubmit={handleLogin}>
          <div className="field">
            <input 
              type="text" 
              placeholder="Enter your name..." 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="login-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
}