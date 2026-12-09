import React from "react";
import "./section2.css";
import ParticleText from "./particalText";

const Section2 = () => {
  return (
    <section id="business" className="section2-wrapper">
      <div className="container">
        <div className="section2-card" data-aos="fade-right" data-aos-duration="800">
          {/* ROW 1 */}
          <div className="row section2-row1 align-items-center">
            <div className="col-12 col-lg-10 text-start">
              <span className="section-eyebrow dark">Our Business</span>
              <p className="building text-start">
                From product strategy and UI/UX to development and marketing - everything under one roof to build <span>successful digital products.</span>
              </p>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="row section2-row2 align-items-center mt-3 mt-md-4 g-3">
            {/* LIST - shows 1st on mobile, 2nd on desktop */}
            <div className="col-12 col-md-7 order-1 order-md-2">
              <div className="text-start bring">
                <ul>
                  <li>Mobile App Development</li>
                  <li>Web Application Development</li>
                  <li>UI/UX Product Design</li>
                  <li>Growth &amp; Digital Marketing (Support Service)</li>
                </ul>
              </div>
            </div>

            {/* PARTICLE - shows 2nd on mobile, 1st on desktop */}
            <div className="col-12 col-md-5 text-center order-2 order-md-1">
              <ParticleText />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section2;
