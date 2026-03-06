import React from "react";
import Hero from "../section/Hero";
import VideoSection from "../components/VideoSection";
import ServicesSection from "../components/ServiceSection";
import WhyChooseUs from "../section/Whyus";
import Industries from "../section/Industries";
import FAQ from "../section/FAQ";
import AIChat from "../section/AIChat";
import TestimonialSlider from "../components/TestimonialSection";

function Home() {
  return (
    <div>
      <Hero />
      <VideoSection />
      <ServicesSection />
      <WhyChooseUs />
      <div className="bg-white">
        <TestimonialSlider />
      </div>
      <Industries />
      <FAQ />
      <AIChat />
    </div>
  );
}

export default Home;
