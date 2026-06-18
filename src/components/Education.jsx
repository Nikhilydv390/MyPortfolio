import "../styles/Education.css";

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="section-title">
        <span>ACADEMIC JOURNEY</span>
        <h2>Education</h2>
      </div>

      <div className="education-container">
        <div className="education-card">
          <div className="edu-year">2023 - 2025</div>

          <div className="edu-content">
            <h3>Master of Computer Applications (MCA)</h3>

            <h4>Galgotias University</h4>

            <p>
              Pursued advanced studies in Computer Applications, focusing on
              software development, web technologies, databases, and modern
              programming concepts.
            </p>

            <span className="cgpa">CGPA: 7.0</span>
          </div>
        </div>

        <div className="education-card">
          <div className="edu-year">2019 - 2022</div>

          <div className="edu-content">
            <h3>Bachelor of Science (Bsc)</h3>

            <h4>Patliputra university</h4>

            <p>
              Developed a strong foundation in Mathematics, including Algebra,
              Calculus, Statistics, Differential Equations, and Analytical
              Problem-Solving, enhancing logical thinking and quantitative
              skills
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
