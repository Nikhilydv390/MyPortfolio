import "../styles/contact.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <p className="contact-subtitle">
        Feel free to reach out for opportunities, collaborations, or just to say
        hello.
      </p>

      <div className="contact-container">
        <div className="contact-card">
          <FaEnvelope className="contact-icon" />
          <h3>Email</h3>
          <p>ny809253@gmail.com</p>
        </div>

        <div className="contact-card">
          <FaPhone className="contact-icon" />
          <h3>Phone</h3>
          <p>+91 XXXXX XXXXX</p>
        </div>

        <div className="contact-card">
          <FaGithub className="contact-icon" />
          <h3>GitHub</h3>
          <a
            href="https://github.com/Nikhilydv390"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/Nikhilydv390
          </a>
        </div>

        <div className="contact-card">
          <FaLinkedin className="contact-icon" />
          <h3>LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/nikhilkumar930449/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            https://www.linkedin.com/in/nikhilkumar930449/
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
