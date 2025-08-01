import React, { useRef } from "react";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/MySkills";
import Education from "./Components/Education";
import OtherSkills from "./Components/OtherSkills";
import Contactus from "./Components/ContactDetails";
import Certifications from "./Components/Certifications";
import Project from "./Components/projects";
import ClickSpark from "./Components/ClickSpark";
import Navbar from "./Components/Navbar";
import Section from "./Components/Section";
import Footer from "./Components/Footer";

const App = () => {
  const mySkillsRef = useRef(null);
  const otherSkillsRef = useRef(null);
  const educationRef = useRef(null);

  return (
    <>
      <ClickSpark
        sparkColor="#fff"
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
      >
        <Navbar />
        <section id="Home">
          <Hero />
        </section>
        <section id="About">
          <About />
        </section>
        <Section />
        <section id="Skills" ref={mySkillsRef}>
          <Skills />
        </section>
        <section ref={otherSkillsRef}>
          <OtherSkills
            scrollTargets={{
              up: mySkillsRef,
              down: educationRef,
            }}
          />
        </section>
        <section ref={educationRef}>
          <Education />
        </section>
        <Certifications />
        <section id="Project">
          <Project />
        </section>

        <section>
          <Contactus />
        </section>
        <Footer />
      </ClickSpark>
    </>
  );
};

export default App;
