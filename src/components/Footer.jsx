import React from "react";
import "./Footer.css";
import f_u_logo from "../assets/imgs/f_u_logo.png";
import location from "../assets/imgs/location_icon.png";
import phn from "../assets/imgs/phn_icon.png";
import email from "../assets/imgs/email_icon.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact-us" className="footer-wrapper">
      <div className="container footer-card">

        {/* ROW 1 */}
        <div className="row align-items-center footer-row-1 g-4">
          <div className="col-12 col-lg-8 text-start" data-aos="fade-up" data-aos-duration="650">
            <span className="section-eyebrow dark">Contact</span>
            <h2 className="footer-title-fu text-start">
              Friends Universe<span>.</span>
            </h2>
            <p className="footer-desc friendly-justify">
              Friends Universe Private Limited is a technology-driven software company based in Bengaluru that designs, develops, and promotes high-performance mobile and web applications, helping startups and businesses launch faster, operate efficiently, and scale confidently.
            </p>
            <div className="footer-statutory-badges">
              <span className="footer-statutory-pill">
                <span className="statutory-lbl">CIN:</span>
                <code>U62090KA2026PTC215046</code>
              </span>
              <span className="footer-statutory-pill">
                <span className="statutory-lbl">D-U-N-S®:</span>
                <code>77-201-0629</code>
              </span>
            </div>
          </div>

          <div className="col-12 col-lg-4 text-lg-end text-start" data-aos="fade-up" data-aos-duration="650" data-aos-delay="100">
            <img
              src={f_u_logo}
              alt="Friends Universe Private Limited Logo"
              className="footer-logo"
            />
          </div>
        </div>

        <hr className="footer-divider" />

        {/* ROW 2 */}
        <div className="row footer-row-2 g-4" data-aos="fade-up" data-aos-duration="650" data-aos-delay="100">

          {/* COL 1: CONTACT DETAILS */}
          <div className="col-12 col-md-6 footer-contact-col">
            <div className="footer-contact-item">
              <img src={location} alt="location" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=46%2F4+Novel+Tech+Park+Begur+GB+Palya+Kudlu+Gate+Bengaluru+560068"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                46/4, Novel Tech Park, Begur, GB Palya Kudlu Gate,
                Bengaluru Urban, Karnataka - 560068, India.
              </a>
            </div>
            <div className="footer-contact-item">
              <img src={phn} alt="phone" />
              <a href="tel:+918087763470" className="footer-contact-link">
                +91 80877 63470
              </a>
            </div>
            <div className="footer-contact-item">
              <img src={email} alt="corporate email" />
              <a href="mailto:contact@friendsuniverse.in" className="footer-contact-link">
                contact@friendsuniverse.in
              </a>
            </div>
            <div className="footer-contact-item">
              <img src={email} alt="director email" />
              <a href="mailto:Shrikant@friendsuniverse.in" className="footer-contact-link">
                Shrikant@friendsuniverse.in
              </a>
            </div>
          </div>

          {/* COL 2: QUICK LINKS */}
          <div className="col-6 col-md-3 footer-links-col text-start">
            <h6 className="footer-title">Navigate</h6>
            <ul className="footer-links">
              <li>
                <a href="#home" onClick={(e) => scrollToSection(e, "home")}>
                  <span className="arrow">›</span>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#business" onClick={(e) => scrollToSection(e, "business")}>
                  <span className="arrow">›</span>
                  <span>Business</span>
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, "about")}>
                  <span className="arrow">›</span>
                  <span>About</span>
                </a>
              </li>
              <li>
                <a href="#contact-us" onClick={(e) => scrollToSection(e, "contact-us")}>
                  <span className="arrow">›</span>
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>

          {/* COL 3: PRODUCT */}
          <div className="col-6 col-md-3 footer-links-col text-start">
            <h6 className="footer-title">Product</h6>
            <ul className="footer-links">
              <li>
                <a href="#product" onClick={(e) => scrollToSection(e, "product")}>
                  <span className="arrow">›</span>
                  <span>inbbl</span>
                </a>
              </li>
              <li>
                <a
                  href="https://inbbl.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="arrow">↗</span>
                  <span>inbbl Website</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ROW 3 */}
        <div className="footer-bottom text-center">
          © {currentYear} Friends Universe Private Limited. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
