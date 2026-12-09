import React, { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import f_u_logo from "../assets/imgs/f_u_logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY || 0);

      if (menuOpen) {
        setNavVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 40) {
        setNavVisible(true);
      } else if (currentY > lastScrollY.current + 6 && currentY > 72) {
        setNavVisible(false);
      } else if (currentY < lastScrollY.current - 2) {
        setNavVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const handleLogoRefresh = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname || "/");
    }
    window.location.reload();
  };

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`navbar-outer ${navVisible ? "" : "nav-hidden"}`}>
      <div className="container">
        <nav className="custom-navbar" aria-label="Main navigation">
          {/* LEFT: BRAND (click to refresh page) */}
          <a
            href="/"
            className="nav-brand"
            onClick={handleLogoRefresh}
            aria-label="Friends Universe Private Limited Home - Refresh page"
          >
            <img src={f_u_logo} alt="Friends Universe Logo" className="nav-logo" />
            <span className="nav-brand-text">Friends Universe</span>
          </a>

          {/* RIGHT: 3 CORE LINKS + MOBILE HAMBURGER */}
          <ul className={`nav-center ${menuOpen ? "open" : ""}`}>
            <li>
              <a
                href="#business"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("business");
                }}
              >
                Business
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about");
                }}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact-us");
                }}
              >
                Contact
              </a>
            </li>
          </ul>

          <button
            type="button"
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
