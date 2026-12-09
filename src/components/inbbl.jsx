import React from "react";
import "./inbbl.css";
import inbblLogo from "../assets/imgs/inbbl-logo.png";

const Inbbl = () => {
  const scrollToContact = () => {
    const section = document.getElementById("contact-us");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="product" className="inbbl-wrapper">
      <div className="container">
        <div className="inbbl-card" data-aos="fade-left" data-aos-duration="800">
          {/* ROW 1 */}
          <div className="row mb-3 mb-md-4">
            <div className="col-12 text-start">
              <span className="section-eyebrow">Flagship App</span>
              <p className="inbbl-heading text-start">
                inbbl - <span>Same world. Closer.</span>
              </p>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="row align-items-center g-3 g-md-4">
            {/* LEFT COL (LOGO) */}
            <div className="col-12 col-md-3 text-center">
              <img src={inbblLogo} alt="inbbl Logo" className="inbbl-logo" />
            </div>

            {/* RIGHT COL (TEXT) */}
            <div className="col-12 col-md-9">
              <p className="inbbl-text friendly-justify">
                inbbl is our flagship social communication platform designed for real people and real moments. Connect through genuine conversations, make friends, host events, and join events around shared interests in a safe and respectful community.
              </p>

              <div className="inbbl-store-status">
                Live on <strong>Google Play Store</strong> &amp; <strong>Apple App Store</strong>
              </div>

              <div className="inbbl-buttons">
                <a
                  href="https://inbbl.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inbbl-btn primary-link"
                >
                  <span>Visit inbbl</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button type="button" className="inbbl-btn outline" onClick={scrollToContact}>
                  Ask About inbbl
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inbbl;
