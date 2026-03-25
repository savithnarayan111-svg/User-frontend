import React from "react";
import "../styles/signup.css";

const Signup = () => {
  return (
    <div className="page">

      <header className="navbar">
        <img src="public/a-clean-and-modern-logo-design-for-a-lau_5DAETxYHTqulqJAGCTu4eQ_T5xMekirR7KUYSCj8gLUyg (1) 1.svg" alt="" srcset="" />


        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">How It Works</a>
          <a href="#">Pricing</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </nav>

        <div className="nav-buttons">
          <button className="pickup">Schedule Pickup</button>
          <button className="login">Log in</button>
        </div>
      </header>

      <div className="form-container">
        <div className="form-card">

          <h2>Create Account</h2>
          <p className="subtitle">Join Comfort Plus today</p>

          <label>Full Name</label>
          <input type="text" placeholder="Enter Full Name" />

          <label>Email Address</label>
          <input type="email" placeholder="Your@gmail.com" />

          <label>Phone number</label>
          <input type="text" placeholder="1234567890" />

          <label>Password</label>
          <input type="password" placeholder="1234567890" />

          <button className="create-btn">Create Account</button>

          <p className="terms">
            By creating an account, you agree to our Terms of Service
            and Privacy Policy.
          </p>

          <p className="signin">
            Already have an account ? <span>Sign In</span>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Signup;