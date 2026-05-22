import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../Styles/Home.css";
import logo from "../assets/logo.png";
import { CgProfile } from "react-icons/cg";
import { HiMenu, HiX } from "react-icons/hi";
import PillNav from "../Animations/PillNav";

const Navbar = () => {
  const location = useLocation();

  const isLoggedIn = !!localStorage.getItem("access");

  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/view_services" },
    { label: "How It Works", href: "/how_it_works" },
    { label: "Pricing", href: "/pricing" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-[#DEEDF4] shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between h-[75px] sm:h-[80px] px-4 sm:px-6 lg:px-8">

        {/* LOGO */}

        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="logo"
            className="h-[45px] sm:h-[55px] md:h-[60px] object-contain"
          />
        </Link>

        {/* DESKTOP NAV */}

        <div className="hidden xl:flex justify-center flex-1">
          <PillNav
            className="custom-nav"
            items={navItems}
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

        {/* RIGHT SIDE DESKTOP */}

        <div className="hidden md:flex items-center gap-3 lg:gap-4">

          <Link to="/place_order">
            <button className="border border-[#3A82A4] bg-white text-[#2c3e50] px-4 lg:px-5 py-2 rounded-lg text-sm lg:text-base transition-all duration-300 hover:bg-[#3A82A4] hover:text-white hover:scale-105">
              Schedule Pickup
            </button>
          </Link>

          {isLoggedIn ? (
            <Link to="/profile/edit_profile">
              <CgProfile className="bg-[#3A82A4] rounded-full text-[38px] text-white p-1 cursor-pointer hover:scale-105 transition-all duration-300" />
            </Link>
          ) : (
            <Link to="/login">
              <button className="border border-[#3A82A4] bg-[#3A82A4] text-white px-4 lg:px-5 py-2 rounded-lg text-sm lg:text-base hover:scale-105 transition-all duration-300">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          className="xl:hidden text-3xl text-[#3A82A4]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`xl:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-[700px]" : "max-h-0"
        }`}
      >
        <div className="bg-white px-6 py-5 shadow-lg">

          {/* NAV LINKS */}

          <div className="flex flex-col gap-5 text-[#2c3e50] font-medium">

            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className={`transition-all duration-300 hover:text-[#3A82A4] ${
                  location.pathname === item.href
                    ? "text-[#3A82A4] font-semibold"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            ))}

          </div>

          {/* BUTTONS */}

          <div className="flex flex-col gap-4 pt-5 mt-5 border-t border-gray-200">

            <Link
              to="/place_order"
              onClick={() => setMenuOpen(false)}
            >
              <button className="w-full border border-[#3A82A4] bg-white px-5 py-3 rounded-lg hover:bg-[#3A82A4] hover:text-white transition-all duration-300">
                Schedule Pickup
              </button>
            </Link>

            {isLoggedIn ? (
              <Link
                to="/profile/edit_profile"
                onClick={() => setMenuOpen(false)}
                className="flex justify-center"
              >
                <CgProfile className="bg-[#3A82A4] rounded-full text-[45px] text-white p-1" />
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                <button className="w-full border border-[#3A82A4] bg-[#3A82A4] text-white px-5 py-3 rounded-lg transition-all duration-300">
                  Login
                </button>
              </Link>
            )}

          </div>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;