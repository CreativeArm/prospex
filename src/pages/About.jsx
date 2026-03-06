import React from "react";
import AboutHero from "../section/AboutHero";
import { AboutStory } from "../section/AboutStory";
import FinalCTA from "../section/FinalCTA";
import { MissionVision } from "../section/MissionVision";
import { CoreValues } from "../section/CoreValues";
import FAQ from "../section/FAQ";

function About() {
  return (
    <div>
      <AboutHero />
      <AboutStory />
      <FinalCTA />
      <MissionVision />
      <CoreValues />
      <FAQ />
    </div>
  );
}

export default About;
