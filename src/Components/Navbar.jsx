import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import "../Styles/Home.css"
import logo from "../assets/logo.png"
import { CgProfile } from "react-icons/cg";
import PillNav from "../Animations/PillNav"

const NavbarPage = () => {
  const location = useLocation();

  const isLoggedIn = !!localStorage.getItem("access");
  return (
<nav className="bg-[#DEEDF4] w-full h-[80px] flex items-center px-6">

  <div className="flex items-center w-full">

    {/* Left (Logo) */}
    <div className="flex-1">
      <img src={logo} alt="logo" className="h-[60px]" />
    </div>

    {/* Center (PillNav) */}

    <div className=" flex justify-center">
      <PillNav
        className="custom-nav"
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/view_services' },
          { label: 'How It Works', href: '/how_it_works' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'About Us', href: '/about' },
          { label: 'Contact', href: '/contact' }
        ]}
        activeHref={location.pathname}
        ease="power2.easeOut"
        baseColor="#DEEDF4"
        pillColor="#ffffff"
        hoveredPillTextColor="#3A82A4"
        pillTextColor="#2c3e50"
        theme="color"
        initialLoadAnimation
      />
    </div>

    {/* Right */}
{/* Right */}
<div className="flex-1 flex justify-end items-center gap-4">
  <Link to="/place_order">
    <button className="border border-[#3A82A4] bg-white px-5 py-2 rounded-lg transition-[padding] duration-300 hover:scale-105">
      Schedule Pickup
    </button>
  </Link>

  {isLoggedIn ? (
    <Link to="/profile/edit_profile">
      <CgProfile className="bg-[#3A82A4] rounded-full text-[35px] text-white p-1 cursor-pointer" />
    </Link>
  ) : (
    <Link to="/login">
{
  isLoggedIn ? (
    <CgProfile size={28} className="cursor-pointer" />
  ) : (
        <button className="border border-[#3A82A4] text-white bg-[#3A82A4] px-5 py-2 rounded-lg transition-[padding] duration-300 hover:scale-105">
      Login
    </button>
  )
}
    </Link>
  )}
</div>

  </div>
</nav>
  )
}

export default NavbarPage