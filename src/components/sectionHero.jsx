import React from "react";
import "./sectionHero.css";
import heroLeft from "../assets/imgs/hero-left.jpg";
import heroRight from "../assets/imgs/hero-right.jpg";

const SectionHero = () => {
  return (
    <section id="home" className="hero-wrapper">
      <div className="container">
        {/* ROW 1 - CONTENT */}
        <div className="row align-items-center text-center mb-4 g-3">
          <div
            className="col-12 col-lg-3 d-none d-lg-flex justify-content-center"
            data-aos="fade-right"
            data-aos-duration="750"
            data-aos-delay="100"
          >
            <div className="tilt-wrapper">
              <img src={heroLeft} alt="Mobile and web app engineering" className="side-img tilt-left" />
            </div>
          </div>

          <div className="col-12 col-lg-6" data-aos="fade-up" data-aos-duration="700">
            <h1 className="hero-title">
              Turn Your Startup Idea Into a Powerful <span>app</span>
            </h1>

            <p className="hero-text">
              We design, develop and promote high-performance mobile and web applications that help startups and businesses launch, grow, and scale faster.
            </p>
          </div>

          <div
            className="col-12 col-lg-3 d-none d-lg-flex justify-content-center"
            data-aos="fade-left"
            data-aos-duration="750"
            data-aos-delay="100"
          >
            <div className="tilt-wrapper">
              <img src={heroRight} alt="Social connections and community events" className="side-img tilt-right" />
            </div>
          </div>
        </div>

        {/* ROW 2 - BUTTON */}
        <div className="row">
          <div className="col-12 d-flex justify-content-center" data-aos="fade-up" data-aos-duration="700" data-aos-delay="150">
            <button
              type="button"
              className="cta-btn"
              onClick={() => {
                const section = document.getElementById("contact-us");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Begin your journey now</span>
              <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionHero;
