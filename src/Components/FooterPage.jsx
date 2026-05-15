import React from 'react'
import "../styles/Home.css";
import logo from "../assets/logo.png"
import { Link } from 'react-router-dom';
import { CiLocationOn } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { SlSocialFacebook } from "react-icons/sl";


const FooterPage = () => {
  return (
   <>
<footer className="bg-[#DEEDF4] text-gray-700 pt-10 pb-5">

  <div className=" mx-8 px-6 grid md:grid-cols-4 gap-8">

    <div>
      <img src={logo} className="mb-4 w-32" />
      <p className="text-sm leading-relaxed">Professional laundry services at your , <br />doorstep. Fresh, reliableand affordable <br /> care for your clothes.
      </p>
      <div className='flex space-x-6 mx-5 my-3' >
      <FaInstagram />
      <SlSocialFacebook />
      <FaXTwitter />
      </div>
    </div>

    {/* Quick Links */}
    
 <div>
  <h3 className="font-bold text-lg mb-3">Quick Links</h3>

  <ul className="space-y-3 text-sm">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About Us</Link></li>
    <li><Link to="/view_services">Services</Link></li>
    <li><Link to="/pricing">Pricing</Link></li>
    <li><Link to="/contact">Contact</Link></li>
  </ul>
</div>

    {/* Services */}
    <div>
      <h3 className="font-bold text-lg mb-3">Our Services</h3>
      <ul className="space-y-3 text-sm">
        <li>Wash & Fold</li>
        <li>Dry Cleaning</li>
        <li>Ironing Service</li>
        <li>Alteration & Repair</li>
        <li>Express Delivery</li>
      </ul>
    </div>

    {/* Contact */}
<div>
  <h3 className="font-bold text-lg mb-3">Contact Us</h3>

  <ul className="space-y-3 text-sm">

    <li className="flex items-center gap-2">
      <CiLocationOn className="text-lg" />
      <span>123 245 Laundry Lane, Clean city, ST 3445</span>
    </li>

    <li className="flex items-center gap-2">
      <FaPhoneAlt className="text-sm" />
      <span>(555) 123-4567</span>
    </li>

    <li className="flex items-center gap-2">
      <CiMail className="text-lg" />
      <span>comfort@gmail.com</span>
    </li>

  </ul>
</div>

  </div>

  {/* Bottom */}
  <div className="max-w-6xl mx-auto px-6 mt-8">
    <hr className="border-green-300 mb-4 border-1" />
    <p className="text-center text-sm text-gray-500">© 2025 Comfort Plus. All rights reserved.</p>
  </div>

</footer>

   </>
  )
}

export default FooterPage