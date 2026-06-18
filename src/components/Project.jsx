import "../styles/Project.css";

const Projects = () => {
  return (
    <section id="projects" className="projects">

      <div className="section-header">
        <span>MY WORK</span>
        <h2>Featured Projects</h2>
        <p>
          Some projects that showcase my skills in
          full-stack development and problem solving.
        </p>
      </div>

      <div className="projects-grid">

        <div className="project-card">
          <div className="project-content">
            <h3>Blog Project</h3>

            <p>
              Full-stack application for creating Blogs with Login & signup authantication.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
            </div>

            <div className="project-buttons">
              <a href="https://kasper-blog-website-04-06-2026.onrender.com/">Live Demo</a>
              <a href="https://github.com/Nikhilydv390/Kasper-Blog-Website-04-06-2026">GitHub</a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <div className="project-content">
            <h3>Apki khidmat - NGO website</h3>

            <p>
              NGO Donation Landing Page to view all the details.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Pure CSS</span>
              <span>JavaScript</span>
            </div>

            <div className="project-buttons">
              <a href="https://apki-khidmat-03-06-2026.vercel.app/">Live Demo</a>
              <a href="https://github.com/Nikhilydv390/apki-khidmat-03-06-2026">GitHub</a>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Projects;