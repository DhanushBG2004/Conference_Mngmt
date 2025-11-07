import HeroSection from "../components/HeroSection";
import RegisterNowSection from "../components/RegisterNowSection";
import WhatWeOffer from "../components/WhatWeOffer";
import StatsSection from "../components/StatsSection";  
import TrustedCustomers from "../components/TrustedCust";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";  

function Home() {
  return (
    <>
      <HeroSection />
      <RegisterNowSection />
      <WhatWeOffer />
      <StatsSection />
      <Testimonials />
      <TrustedCustomers />
      <Footer />
    </>
  );
}

export default Home;
