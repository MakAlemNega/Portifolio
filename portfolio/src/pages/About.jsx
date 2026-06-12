import { Outlet } from "react-router";

import PersonalInfo from "../components/PersonalInfo";
import Education from "../data/Education";
import Experience from "../data/Experience";
import TechnicalSkills from "../components/TechnicalSkills";
function About() {
  return (
    <div>
      <>
        <PersonalInfo />
        <Education />
        <Experience />
        <TechnicalSkills />
      </>
      <Outlet />
    </div>
  );
}

export default About;
