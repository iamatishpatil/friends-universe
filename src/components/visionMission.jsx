import React from "react";
import "./visionMission.css";

const VisionMission = () => {
  return (
    <section id="about" className="vm-wrapper">
      <div className="container">
        <div className="vm-card" data-aos="fade-up" data-aos-duration="700">
          {/* ROW 1 */}
          <div className="row g-3 g-lg-4 mb-2 mb-md-3">
            <div className="col-12 text-start">
              <span className="section-eyebrow">About Us</span>
              <h2 className="vm-title text-start">
                Local roots <span>Global reach</span>
              </h2>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="row align-items-stretch g-3 g-lg-4">
            {/* COL 1 */}
            <div className="col-12 col-md-6">
              <div className="vm-box">
                <h4>Vision</h4>
                <p className="vm-justify">
                  To build a global ecosystem for digital platforms that make <span>meaningful communication, authentic connections, and trusted social interactions</span> accessible to everyone.
                </p>
              </div>
            </div>

            {/* COL 2 */}
            <div className="col-12 col-md-6">
              <div className="vm-box">
                <h4>Mission</h4>
                <p className="vm-justify">
                  To design and develop innovative mobile and web applications through product innovation, scalable technology, and user-focused experiences. Friends Universe aims to <span>create digital solutions that help startups and communities thrive in the modern world.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
