import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
function Navbar() {
  const [active, setActive ] = useState("home");
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if(entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );
    sections.forEach((section )=> observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="#home" className="logo">
          <img src={logo} alt="Logo" />
          <span className="logo-text"></span>
      </a>

        <ul className="nav-links">
          <ul className="nav-links">
  <li>
    <a 
      href="#about" 
      className={active === "about" ? "active" : ""}
    >
      About
    </a>
  </li>

  <li>
    <a 
      href="#skills" 
      className={active === "skills" ? "active" : ""}
    >
      Skills
    </a>
  </li>

  <li>
    <a 
      href="#projects" 
      className={active === "projects" ? "active" : ""}
    >
      Projects
    </a>
  </li>

  <li>
    <a 
      href="#ideas" 
      className={active === "ideas" ? "active" : ""}
    >
      Ideas
    </a>
  </li>

  <li>
    <a 
      href="#contact" 
      className={active === "contact" ? "active" : ""}
    >
      Contact
    </a>
  </li>

  <li>
    <a 
      href="#resume" 
      className={active === "resume" ? "active" : ""}
    >
      Resume
    </a>
  </li>
</ul>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;