function Ideas() {
  return (
    <section id="ideas">
      <div className="container">
        <h2 className="section-title">
          Ideas I'm Exploring <span className="sparkle">✨</span>
        </h2>

        <div className="ideas-grid">

          <div className="idea-card cs">
            <h3>💻 Computer Science</h3>
            <ul>
              <li>Machine Learning</li>
              <li>Full Stack Development</li>
              <li>Operating Systems</li>
              <li>System Design Basics</li>
              <li>Artificial Intelligence</li>
            </ul>
          </div>

          <div className="idea-card law">
            <h3>⚖️ Law</h3>
            <ul>
              <li>Logical Reasoning</li>
              <li>Reading Comprehension</li>
              <li>Legal Reasoning</li>
            </ul>
          </div>

          <div className="idea-card fusion">
            <h3>🚀 Law × CS</h3>
            <ul>
              <li>AI Ethics & Regulation</li>
              <li>Data Privacy</li>
              <li>Legal Tech</li>
            </ul>
          </div>

          <div className="idea-card general">
            <h3>🌍 General Topics</h3>
            <ul>
              <li>Geopolitics</li>
              <li>Digital Designing & Editing</li>
              <li>Study Notes</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Ideas;