import React, { useState } from "react";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    mail: "",
    pass: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    api.post("user/login/", formData)
      .then((res) => {

        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);

        console.log("Login success");
        navigate("/");

      })
      .catch((err) => {
        console.log(err);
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
            name="mail"
            placeholder="Email"
            className="input-field"
            value={formData.mail}
            onChange={handleChange}
          />

          <input
            type="password"
            name="pass"
            placeholder="Enter password"
            className="input-field"
            value={formData.pass}
            onChange={handleChange}
          />

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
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
          Don't have an account? <Link to="signup">Register now</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;