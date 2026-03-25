import React from "react";
import "../styles/Login.css";

const Login = () => {
  return (
    <div className="login-page">

    <header className="navbar">
        <img src="public/a-clean-and-modern-logo-design-for-a-lau_5DAETxYHTqulqJAGCTu4eQ_T5xMekirR7KUYSCj8gLUyg (1) 1.svg" alt="" srcset="" />
      </header>

      <div className="login-container">
        <div className="login-card">

          <h2>Welcome Back</h2>
          <p className="sub-text">sign in to your account</p>

          <input
            type="text"
            placeholder="Email or phone number"
            className="input-field"
          />

          <input
            type="password"
            placeholder="Enter password"
            className="input-field"
          />
          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>

            <a href="#">Forgot password?</a>
          </div>

           <button className="signin-btn">sign in</button>
           <br />


          <div className="google-login">
            <button className="google-btn">

            Or sign in with Google
            </button>
          </div>

          <p className="signup">
            Dont have an account? <a href="#">Sign up now</a>
          </p>

          
        </div>
      </div>
    </div>
  );
};

export default Login;