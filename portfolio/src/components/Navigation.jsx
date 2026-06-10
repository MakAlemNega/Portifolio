import { Link } from "react-router";
function Navigation() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/about">About</Link>
        {" | "}
        <Link to="/contacts">Contacts</Link>
        {" | "}
        <Link to="/projects">Projects</Link>
      </nav>
    </div>
  );
}

export default Navigation;
