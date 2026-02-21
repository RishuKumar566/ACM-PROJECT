import React from "react";
 

const Admine = () => {
  return (
    <div className="admin-page">
      {/* Floating bubble background */}
      <div className="bubbles">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      {/* Dashboard Content */}
      <div className="admin-content">
        <h3 className="admin-title">✨ ADMIN DASHBOARD ✨</h3>
        <div className="admin-buttons">
          <button className="btn add-btn">➕ Add</button>
          <button className="btn list-btn">📋 Events</button>
        </div>
      </div>
    </div>
  );
};

export default Admine;