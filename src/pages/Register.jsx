import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const registerUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/users/register",
        user
      );

      alert(res.data);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      <h2>Create Account </h2>
      <p className="subtitle">Register to get started</p>

      <input
        name="name"
        placeholder="Full Name"
        onChange={handleChange}
      />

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

      <button onClick={registerUser}>Register</button>

      <p className="link-text">
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
  </div>
);
}
export default Register;