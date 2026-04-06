import React from 'react'
import "../styles/Home.css";
import logo from "../assets/logo.png"
import { Link } from 'react-router-dom';

const FooterPage = () => {
  return (
   <>
<footer className="bg-[#DEEDF4] text-gray-700 pt-10 pb-5">

  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">

    <div>
      <img src={logo} className="mb-4 w-32" />
      <p className="text-sm leading-relaxed">Professional laundry services at your doorstep. Fresh, reliableand affordable care for your clothes.
      </p>
    </div>

    {/* Quick Links */}
    
 <div>
  <h3 className="font-bold text-lg mb-3">Quick Links</h3>

  <ul className="space-y-2 text-sm">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About Us</Link></li>
    <li><Link to="/services">Services</Link></li>
    <li><Link to="/pricing">Pricing</Link></li>
    <li><Link to="/contact">Contact</Link></li>
  </ul>
</div>

    {/* Services */}
    <div>
      <h3 className="font-bold text-lg mb-3">Our Services</h3>
      <ul className="space-y-2 text-sm">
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
      <p className="text-sm">123 245 Laundry Lane, Clean city, ST 3445</p>
      <p className="text-sm">(555) 123-4567</p>
      <p className="text-sm">comfort@gmail.com</p>
    </div>

  </div>

  {/* Bottom */}
  <div className="max-w-6xl mx-auto px-6 mt-8">
    <hr className="border-gray-300 mb-4" />
    <p className="text-center text-sm">© 2025 Comfort Plus. All rights reserved.</p>
  </div>

</footer>

   </>
  )
}

export default FooterPage