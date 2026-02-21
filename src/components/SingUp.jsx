import React, { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom"; // Import from react-router-dom for navigation
import axios from "axios";
import { useContext } from "react";
import { EventContext } from "../context/Context";

const Signup = () => {
  const [confirmPassword,setConfirmPassword]=useState('');
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    collegeId: "",
  });
  const { url } = useContext(EventContext);
  console.log(url);

  const navigate = useNavigate(); // Initialize useNavigate
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    // if (name === "password") {
    //   validatePassword(value);
    // }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const validatePassword = () => {
    const isLengthValid = formData.password.length >= 6;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);


    if (!isLengthValid || !hasUpperCase || !hasSpecialChar) {
      setPasswordError(
        "Password must be at least 6 characters, contain an uppercase letter and a special character."
      );
      return
    } else {
      setPasswordError("");
    }
    
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !==confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (passwordError) {
      alert("Please fix password issues");
      return;
    }

    try {
      const res = await axios.post(`${url}/user/register`, formData);
      console.log(res);
      alert("Registration successful!");
      navigate("/login"); // Redirect to login page after successful registration
    } catch (err) {
      console.error(err);
      // alert("Error in registration");
    }

    // Proceed with form submission
    
    
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        {passwordError && <p className="error-text">{passwordError}</p>}

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e)=>setConfirmPassword(e.target.value)}
          required
        />

        <input
          type="text"
          name="collegeId"
          placeholder="College ID"
          value={formData.collegeId}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        {/* 👇 Add the login redirect section here */}
        <div className="login-redirect">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signup;
