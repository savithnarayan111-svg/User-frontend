import React from "react";
import "../styles/Home.css";

const Home = () => {
  return (
    <div>

      {/* <header className="id">
        <img src="public/a-clean-and-modern-logo-design-for-a-lau_5DAETxYHTqulqJAGCTu4eQ_T5xMekirR7KUYSCj8gLUyg (1) 1.svg" alt="" srcset="" />

        <ul className="nav-links">
          <li><a href="/#">Home</a></li>
          <li><a href="/#">Services</a></li>
          <li><a href="/#">How It Works</a></li>
          <li><a href="/#">Pricing</a></li>
          <li><a href="/#">About Us</a></li>
          <li><a href="/#">Contact</a></li>
        </ul> */}

        {/* <div className="nav-buttons">
          <button className="pickup-btn">Schedule Pickup</button>
          <button className="login-btn">Log In</button>
        </div> */}
      {/* </header> */}


      <section className="hero">

        <div className="hero-text">
          <h1>
            Professional <span>Laundry Services</span> at Your Doorstep
          </h1>

          <p>
            Experience fast, reliable, and affordable laundry care.
            We pick up, clean, and deliver so you can focus on what matters most.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Schedule Pickup</button>
            <button className="secondary-btn">View Services</button>
          </div>
        </div>

        <div className="hero-image">
          <img src="public/using-washing-machine-detergent-bottles-illustration 1.png" alt="" />
        </div>

      </section>


      <section className="features">

        <h2>Why Comfort Plus?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h4>Doorstep Pickup & Delivery</h4>
            <p>Convenient pickup and delivery from your home.</p>
          </div>

          <div className="feature-card">
            <h4>Express & Normal Service</h4>
            <p>Choose between standard or express laundry service.</p>
          </div>

          <div className="feature-card">
            <h4>Quality Fabric Care</h4>
            <p>Your clothes are handled with premium care.</p>
          </div>

          <div className="feature-card">
            <h4>Transparent Pricing</h4>
            <p>No hidden charges, clear and simple pricing.</p>
          </div>

        </div>
      </section>


      <section className="services">

        <h2>Our Services</h2>

        <div className="service-grid">

          <div className="service-card">
            <img src="public/Rectangle 485.png" alt="" />
            <h4>Wash & Fold</h4>
            <p>Everyday laundry washed, dried and neatly folded.</p>
          </div>

          <div className="service-card">
            <img src="public/Laundry and garment care services 2.png" alt="" />
            <h4>Dry Cleaning</h4>
            <p>Professional cleaning for suits, dresses and delicate items.</p>
          </div>

          <div className="service-card">
            <img src="public/Laundry and garment care services 3.png" alt="" />
            <h4>Pressed Ironing</h4>
            <p>Crisp wrinkle-free clothes ready for any occasion.</p>
          </div>

          <div className="service-card">
            <img src="public/Laundry and garment care services 4.png" alt="" />
            <h4>Repair & Alterations</h4>
            <p>Mending tears, button replacement and fitting.</p>
          </div>

        </div>

      </section>


      <section className="steps">

        <h2>How It Works</h2>

        <div className="step-line">

          <div className="step">
            <div className="step-number">01</div>
            <h4>Schedule Pickup</h4>
            <p>Book a slot via website or app.</p>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <h4>We Clean</h4>
            <p>Expert washing, drying and folding.</p>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <h4>We Deliver</h4>
            <p>Fresh clothes delivered to your door.</p>
          </div>

        </div>

      </section>
      <div>

      <section className="trusted-section">

        <div className="trusted-left">
          <h2>Trusted by Thousands of Happy Customers</h2>
          <p>
            Don’t just take our word for it. Here's what our customers have to say.
          </p>

          <div className="trusted-card">
            <h4>Satisfaction Guaranteed</h4>
            <span>
              If you're not happy with our service, we'll re-clean your items for free.
            </span>
          </div>

          <div className="trusted-card active">
            <h4>Top Rated Quality</h4>
            <span>4.9/5 stars from over 2,000 reviews.</span>
          </div>
        </div>

        <div className="review-card">
          <div className="review-stars">★★★★★</div>

          <p className="review-text">
            Comfort Plus has been a game-changer for my busy schedule. The quality
            is exceptional and the convenience is unbeatable.
          </p>

          <div className="review-user">
            <img
              src="https://i.pravatar.cc/40"
              alt="user"
            />
            <div>
              <strong>Sarah Jenkins</strong>
              <p>Regular customer</p>
            </div>
          </div>
        </div>

      </section>


      <section className="faq-section">

        <h2>
          FAQ <span>(Frequently Asked Questions)</span>
        </h2>

        <div className="faq-item">
          <p>1. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>2. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>3. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>4. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>5. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

      </section>


      <section className="cta-section">

        <h2>Ready for Fresh, Clean Clothes?</h2>

        <p>
          Schedule your first pickup today and experience the convenience of
          professional laundry care delivered to your door.
        </p>

        <div className="cta-buttons">
          <button className="btn-primary">Schedule Your Pickup</button>
          <button className="btn-outline">Call Us Now</button>
        </div>

      </section>


      
    </div>

    </div>
  );
};

export default Home;