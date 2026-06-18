function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="doodle-heading">Projects</h2>

        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <h3>HireNest Smart startup Recruitement Platform</h3>
            <p>HireNest is a smart and easy-to-use web platform designed to connect early-stage startups with skilled individuals or students looking for exciting ventures and work experiences.</p>
            <p className="tech-stack">This full-stack project is built using the MERN stack (MongoDB, Express.js, React.js, Node.js) and demonstrates end-to-end web development across the frontend, backend, and database layers.</p>

            <div className="project-links">
              <a
                href="https://github.com/nehas005/HireNest"
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                View on GitHub
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <h3>CPU Scheduling Simulator</h3>
            <p>This project implements and compares five classic CPU scheduling algorithms using clean, efficient, array-based data structures. It simulates how an operating system schedules processes, logs a full execution timeline, and generates detailed performance statistics.</p>
            <p className="tech-stack">This project demonstrates how different CPU scheduling algorithms behave under the same workload.
Using array-based queues and heaps ensures efficiency, clarity, and predictable performance.</p>

            <div className="project-links">
              <a
                href="https://github.com/geek4s/process-scheduler-"
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
