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
            <h3>Online Examination System</h3>

            <p>
              Full-stack application for creating,
              managing, and conducting online exams
              with automated result generation.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
            </div>

            <div className="project-buttons">
              <a href="/">Live Demo</a>
              <a href="/">GitHub</a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <div className="project-content">
            <h3>Leave Management System</h3>

            <p>
              Employee leave tracking system with
              approval workflows, authentication,
              and reporting dashboard.
            </p>

            <div className="tech-stack">
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <div className="project-buttons">
              <a href="/">Live Demo</a>
              <a href="/">GitHub</a>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Projects;