import React, { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import SectionHero from './components/sectionHero.jsx';
import Section2 from './components/section2.jsx';
import Inbbl from './components/inbbl.jsx';
import Supporting from './components/supporting.jsx';
import VisionMission from './components/visionMission.jsx';
import Footer from './components/Footer.jsx';
import './styles/color.css';
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 40,
    });

    const handleLoad = () => AOS.refresh();
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <div className="App">
      <Navbar />
      <SectionHero />
      <Section2 />
      <Inbbl />
      <Supporting />
      <VisionMission />
      <Footer />
    </div>
  );
}

export default App;
