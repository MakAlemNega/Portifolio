import PersonalInfo from '../components/PersonalInfo';
import Education from '../components/Education';
import Experience from '../components/Experience';
import TechnicalSkills from '../components/TechnicalSkills';

function About() {
  return (
    <div>
      <PersonalInfo />
      <Education />
      <Experience />
      <TechnicalSkills />
    </div>
  );
}

export default About;