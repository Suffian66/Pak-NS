import React from "react";
import Hero from "../components/Home/Hero";
import TrustStrip from "../components/Home/TrustStrip";
import CompanyOverview from "../components/Home/Overview";
import OurServices from "../components/Home/Services";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import MeetOurTeam from "../components/Home/Team";
import PECBSection from "../components/Home/PECB";


const Home = () => {
  return (
    <>
      <Hero />
      <CompanyOverview />
      <OurServices />
      <WhyChooseUs />
      <PECBSection />
      <MeetOurTeam />
      {/* <TrustStrip /> */}
    </>
  );
};

export default Home;
