import React from "react";
import "./supporting.css";
import supporting_img from "../assets/imgs/supporting_img.png";
import "./languages.css";

const Languages = () => {
  return (
    <div className="language-wrapper">
      <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="100">
        <div className="marquee">
          <img src={supporting_img} alt="languages" />
          <img src={supporting_img} alt="languages duplicate" />
        </div>
      </div>
    </div>
  );
};

export default Languages;
