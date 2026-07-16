import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";


function Login() {
  const [user, setUser] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:8080/users/login", user);

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login Success");
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2>Login</h2>
      <p className="subtitle">Access your dashboard</p>

      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button onClick={loginUser}>Login</button>

      <p className="link-text">
        Don't have an account? <Link to="/register">New Register</Link>
      </p>

      <p className="link-text">
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
    </div>
  </div>
);
}
export default Login;