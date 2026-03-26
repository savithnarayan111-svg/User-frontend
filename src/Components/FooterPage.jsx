import React from 'react'
import "../styles/Home.css";

const FooterPage = () => {
  return (
   <>
   <footer className="footer">

        <div className="footer-container">

          <div>
            <h3>Comfort Plus</h3>
            <p>
              Professional laundry services at your doorstep. Fresh, reliable
              and affordable care for your clothes.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Services</li>
              <li>Pricing</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3>Our Services</h3>
            <ul>
              <li>Wash & Fold</li>
              <li>Dry Cleaning</li>
              <li>Ironing Service</li>
              <li>Alteration & Repair</li>
              <li>Express Delivery</li>
            </ul>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>123 245 Laundry Lane</p>
            <p>(555) 123-4567</p>
            <p>comfort@gmail.com</p>
          </div>

        </div>

        <div className="footer-bottom">
          <hr class="border-t border-gray-300 my-4"></hr>
          <p>2025 Comfort plus. All rights reserved.</p>
        </div>

      </footer>

   </>
  )
}

export default FooterPage