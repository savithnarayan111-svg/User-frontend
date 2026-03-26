import React from 'react'
import { Link } from 'react-router-dom'
import "../Styles/Home.css"
import logo from "../assets/logo.png"

const NavbarPage = () => {
  return (
    <nav className="id">
              <img src={logo}/>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/works">How It Works</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
        <div className="nav-buttons">
        <Link to="/place_order"><button className="pickup-btn">Schedule Pickup</button></Link>
          <Link to="/login"><button className="login-btn">Log In</button></Link>
        </div>
    </nav>
  )
}

export default NavbarPage