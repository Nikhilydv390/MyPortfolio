import "../styles/About.css";

function About() {
  return (
      <section id="about" className="about-section">
      <div className="about-container">
        
        <span className="section-tag">ABOUT ME</span>

        <h2>
          Turning Ideas Into
          <span> Digital Experiences</span>
        </h2>

        <p className="about-text">
          I'm a Full Stack Developer passionate about building
          modern, responsive, and scalable web applications.
          I enjoy creating intuitive user interfaces and robust
          backend systems using React, Node.js, Express.js, and MongoDB.
        </p>

        <p className="about-text">
          My focus is on writing clean code, solving real-world
          problems, and continuously learning new technologies
          to deliver impactful digital solutions.
        </p>

        <div className="about-stats">
          <div className="stat-card">
            <h3>10+</h3>
            <p>Projects Built</p>
          </div>

          <div className="stat-card">
            <h3>Full Stack</h3>
            <p>Development</p>
          </div>

          <div className="stat-card">
            <h3>100%</h3>
            <p>Learning Mindset</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;