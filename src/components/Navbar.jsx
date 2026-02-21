
import React, { useState, useContext } from "react";
import "./Navbar.css";
import nac from "../assets/NAAC.ad208ce3.png";
import nba from "../assets/nba2.png";
import acm from "../assets/acm.png";
import tulaslogo from "../assets/tulaslogo.png";
import { Link } from "react-scroll";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { EventContext } from "../context/Context";

const Navbar = () => {
  const { user, setUser, setToken, token } = useContext(EventContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    navigate("/");
  };

  const renderProfileDropdown = () => (
    <div className="profile-dropdown">
      <span>👤</span>
      <div className="dropdown-content">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>College ID:</strong> {user?.collegeId}</p>
        <hr />
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );

  return (
    <nav className="navbar">
      {/* Logo group */}
      <div className="logo-group">
        <div className="logo-box"><img src={tulaslogo} alt="Tulas Logo" /></div>
        <div className="logo-box"><img src={nac} alt="NAAC Logo" /></div>
        <div className="logo-box"><img src={nba} alt="NBA Logo" /></div>
        <div className="logo-box"><img src={acm} alt="ACM Logo" /></div>
      </div>

      {/* Hamburger icon */}
      <div className={`hamburger ${isMobileMenuOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span></span><span></span><span></span>
      </div>

      {/* Navigation links */}
      <ul className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
        {["home", "about", "events", "resource", "contact"].map((section) => (
          <li key={section}>
            <Link
              to={section}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={closeMenu}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          </li>
        ))}
        <li className="mobile-auth-links">
          {user ? renderProfileDropdown() : (
            <RouterLink to="/login" onClick={closeMenu}>Login</RouterLink>
          )}
        </li>
      </ul>

      {/* Desktop Login/Profile */}
      <div className="auth-links">
        {token ? renderProfileDropdown() : (
          <RouterLink to="/login">Login</RouterLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
