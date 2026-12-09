import React from "react";
import "./supporting.css";
import Languages from "./languages.jsx";

const Supporting = () => {
  return (
    <section className="supporting-wrapper">
      <div className="container">
        <div className="supporting-card" data-aos="fade-up" data-aos-duration="700">
          <div className="row mb-3">
            <div className="col-12 text-start">
              <span className="section-eyebrow">Community</span>
              <p className="supporting-heading text-start">
                Supporting diverse communities <br />
                across <span>Bharat.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Languages />
    </section>
  );
};

export default Supporting;
