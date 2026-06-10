import "../Styles.css";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <div>
      <h1>Hi, I'm Makbel Alemayehu</h1>
      <img src="#" alt="profile picture" />
      <h2>Web & Software Developer, and an AI enthusiast</h2>
      <p>
        I build web applications, software projects and ERP systems that solve
        real-world problems.
      </p>
      <p>
        Passionate about building software solutions, and modern web
        applications.
      </p>
      <Link to="/projects">
        <button>View Projects</button>
      </Link>
      <Link to="/contacts">
        <button>Contact Me</button>
      </Link>
    </div>
  );
}

export default Hero;
