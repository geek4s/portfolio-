import htmlIcon from "../assets/icons/html.png";
import cIcon from "../assets/icons/c.png";
import reactIcon from "../assets/icons/react.png";
import bulbIcon from "../assets/icons/bulb.png";
import dataIcon from "../assets/icons/data.png";
import pencilIcon from "../assets/icons/pencil.png";

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title">Skills ✨</h2>
        <div className="skills-grid">

  <div className="skill-card">
    <img src={htmlIcon} alt="html" />
    <span>HTML, CSS & JavaScript</span>
  </div>

  <div className="skill-card">
    <img src={cIcon} alt="c python" />
    <span>C & Python Programming</span>
  </div>

  <div className="skill-card">
    <img src={reactIcon} alt="react" />
    <span>React Development</span>
  </div>

  <div className="skill-card">
    <img src={bulbIcon} alt="logic" />
    <span>Problem Solving & DSA</span>
  </div>

  <div className="skill-card">
    <img src={dataIcon} alt="data" />
    <span>Data Structures & Algorithms</span>
  </div>

  <div className="skill-card">
    <img src={pencilIcon} alt="learning" />
    <span>Continuous Learning & Tech Exploration</span>
  </div>

</div>
        
    
      </div>
    </section>
  );
}

export default Skills;