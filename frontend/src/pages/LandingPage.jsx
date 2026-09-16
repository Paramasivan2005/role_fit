import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Home from "../components/LandingPageComponents/Home";
import Working from "../components/LandingPageComponents/Working";
import Features from "../components/LandingPageComponents/Features";
import Pricing from "../components/LandingPageComponents/Pricing";
import Footer from "../components/LandingPageComponents/Footer";

const LandingPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#pricing") {
      setTimeout(() => {
        document.getElementById("pricing")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div>
      <Home />
      <Working />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
};

export default LandingPage;