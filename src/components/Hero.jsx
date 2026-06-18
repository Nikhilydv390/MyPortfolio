import "../styles/Hero.css";
import Profile from "../assets/portfolio.jpeg";
import resume from "../assets/resume.pdf";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">👋 Welcome to my portfolio</span>

        <p className="greeting">Hello, I'm</p>

        <h1>
          Nikhil <span>kumar</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p className="hero-text">
          I build modern, responsive, and scalable web applications using React,
          Node.js, Express.js, MongoDB, and JavaScript. Passionate about
          creating seamless user experiences and efficient backend systems.
        </p>

        <div className="hero-btns">
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Download Resume
          </a>

          <a href="#projects">
            <button className="secondary-btn">View Projects</button>
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-circle">
          <img src={Profile} style={{width:'100%', objectFit:'contain'}} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
