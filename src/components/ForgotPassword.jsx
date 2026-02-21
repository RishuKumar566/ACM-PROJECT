import React, { useState } from 'react';
import axios from 'axios';
import './Login.css'; // You can reuse the same CSS
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { EventContext } from '../context/Context';

const ForgotPassword = () => {
  const { url } = useContext(EventContext);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      const res = await axios.post(`${url}/user/send-otp`, { email });
      if (res.data.success) {
        alert('OTP sent to your email.');
        setStep(2);
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert('Failed to send OTP');
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await axios.post(`${url}/user/verify-otp`, { email, otp });
      if (res.data.success) {
        alert('OTP verified.');
        setStep(3);
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert('OTP verification failed.');
    }
  };

  const handleResetPassword = async () => {
    try {
      const res = await axios.post(`${url}/user/reset-password`, {
        email,
        newPassword,
      });
      if (res.data.success) {
        alert('Password reset successfully. Please login.');
        navigate('/login');
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert('Password reset failed.');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <h2>Reset Password</h2>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button onClick={handleSendOtp}>Send OTP</button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button onClick={handleVerifyOtp}>Verify OTP</button>
          </>
        )}

        {step === 3 && (
          <>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <button onClick={handleResetPassword}>Reset Password</button>
          </>
        )}
      </form>
    </div>
  );
};

export default ForgotPassword;
