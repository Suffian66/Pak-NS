import React from "react";
import Hero from "../components/Home/Hero";
import CompanyOverview from "../components/Home/Overview";
import OurServices from "../components/Home/Services";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import MeetOurTeam from "../components/Home/Team";
import PECBSection from "../components/Home/PECB";
import HomeCTA from "../components/Home/CTA";
import Footer from "../components/Footer";


const Home = () => {
  return (
    <>
      <Hero />
      <CompanyOverview />
      <OurServices />
      <WhyChooseUs />
      <PECBSection />
      <MeetOurTeam />
      <HomeCTA />
      <Footer />
    </>
  );
};

export default Home;
