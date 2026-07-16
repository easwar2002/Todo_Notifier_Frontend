import { useState } from "react";
import axios from "axios";
import { AUTH_API } from "../services/api"; 
import "../styles/ForgotPassword.css";



function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
  try {
    await AUTH_API.post("/forgot-password", {
      email: email
    });

    alert("Reset link sent to your email ✅");
  } catch (err) {
    console.error(err);
    alert("Failed to send email ❌");
  }
};

  return (
  <div className="forgot-container">
    <div className="forgot-card">
      <h2>Forgot Password </h2>
      <p className="forgot-subtitle">
        Enter your email to receive a reset link
      </p>

      <input
        type="email"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button className="forgot-btn" onClick={handleSubmit}>
        Send Reset Link
      </button>
    </div>
  </div>
);
}

export default ForgotPassword;