import React from 'react'
import { Link } from 'react-router-dom'
import "../Styles/Home.css"

const NavbarPage = () => {
  return (
    <nav className="id">
              <img src="public/a-clean-and-modern-logo-design-for-a-lau_5DAETxYHTqulqJAGCTu4eQ_T5xMekirR7KUYSCj8gLUyg (1) 1.svg" alt="" srcset="" />

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/how">How It Works</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
        <div className="nav-buttons">
          <button className="pickup-btn">Schedule Pickup</button>
          <button className="login-btn">Log In</button>
        </div>
    </nav>
  )
}

export default NavbarPage