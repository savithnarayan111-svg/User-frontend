import React, { useState } from "react";
import "../Styles/Login.css";
import { useNavigate,useLocation } from "react-router-dom";
import api from "../api/api";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ here

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
const handleLogin = (e) => {
  e.preventDefault();

  const from = location.state?.from?.pathname || "/";

  api.post("user/login/", formData)
    .then((res) => {

      console.log(res.data);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      console.log("Login success");

      navigate(from);
    })
    .catch((err) => {
      console.log(err.response?.data);
      alert("Invalid login credentials");
    });
};

  return (
    <div className="login-container">
      <div className="login-card">

        <h2>Welcome Back</h2>
        <p className="sub-text">Sign in to your account</p>

        {/* ✅ FORM ADDED */}
        <form onSubmit={handleLogin}>

          <input
            type="text"
            name="email"
            placeholder="Email"
            className="input-field"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            className="input-field"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
          <Link to="/forgot-password">Forgot password?</Link>
          </div>

          {/* ✅ submit button */}
          <button type="submit" className="signin-btn">
            Sign in
          </button>

        </form>

        <div className="google-login">
          <button className="google-btn">
            Or sign in with Google
          </button>
        </div>

        <p className="signup">
          Don't have an account? <Link to="/signup">Register now</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;