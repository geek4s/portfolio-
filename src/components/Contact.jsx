import githubIcon from "../assets/icons/github.png";
import linkedinIcon from "../assets/icons/linkedin.png";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me!</h2>

      <p>Email: nishitha7701@gmail.com</p>

     <div className="contact-links">
  <a 
    href="https://www.linkedin.com/in/nishitha-sathish/" 
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={linkedinIcon} alt="LinkedIn" />
    LinkedIn
  </a>

  <a 
    href="https://github.com/geek4s" 
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src={githubIcon} alt="GitHub" />
    GitHub
  </a>
</div>
    </section>
  );
}

export default Contact;