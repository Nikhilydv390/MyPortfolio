import "../styles/Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";


function Footer() {
  return (
        <footer className="footer">

      <div className="footer-glow"></div>

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Nikhil Kumar</h2>

          <p>
            Full Stack Developer passionate about building
            scalable web applications and creating beautiful
            digital experiences.
          </p>

          <div className="social-links">
            <a href="https://github.com/Nikhilydv390" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/nikhilkumar930449/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a href="ny809253@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="footer-nav">
          <h4>Navigation</h4>

          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Let's Connect</h4>

          <p>Available for internships and opportunities.</p>

          <a href="mailto:yourmail@gmail.com" className="email-btn">
            Say Hello
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nikhil Kumar • Built with React
        </p>

        <a href="#home" className="scroll-top">
          <FaArrowUp />
        </a>
      </div>

    </footer>
  );
}

export default Footer;