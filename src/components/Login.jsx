import React, { useState } from "react";
import "./Login.css";
import { data, Link, useNavigate } from "react-router-dom"; // for SPA routing
import axios from "axios";
import { useContext } from "react";
import { EventContext } from "../context/Context";
import { Navigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { url, setToken, setUser } = useContext(EventContext); // include setToken & setUser

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post(`${url}/user/login`, {
        email,
        password,
      });

      if (res.data.success) {
         
        setToken(res.data.token);
        setUser(res.data.user); // Save user details
        console.log(res,data);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        navigate("/");
      } else {
        alert(res.data.message || "Login Failed");
      }
    } catch (err) {
      console.log(err);
      alert("An error occurred during login.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        <div className="forgot-password">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button type="submit">Login</button>

        <div className="signup-redirect">
          <p>
            Don't have an account ? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
