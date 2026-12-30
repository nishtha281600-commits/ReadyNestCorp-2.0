import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({ onLogin }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">R</span>
        <span>ReadyNest<span className="logo-accent">Corp.</span></span>
      </div>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#careers">Careers</a>
        <a href="#contact">Contact</a>
      </div>

      <Link to="/login" className="navbar-button">
  Login ↗
</Link>

    </nav>
  );
}

export default Navbar;