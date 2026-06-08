import { Link } from 'react-router-dom';
import './FocusAreas.css';

const FocusAreas = () => {
  const focusAreas = [
    {
      title: "Mentorship",
      description: "Connecting individuals with experienced mentors who provide guidance, support, and wisdom to help navigate life's challenges and opportunities.",
      icons: ["🛠️"]
    },
    {
      title: "Education",
      description: "Comprehensive preparation programs that equip students with the academic skills, knowledge, and confidence needed for higher education success.",
      icons: ["📖"]
    },
    {
      title: "Community Development",
      description: "Building stronger communities through life skills training, faith-based guidance, and holistic transformation programs that create lasting positive change.",
      icons: ["🤝"]
    }
  ];

  return (
    <section className="focus-areas section">
      <div className="container">
        <div className="section-header">
          <h2>Our focus areas</h2>
        </div>
        
        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <div key={index} className="focus-card">
              <div className="focus-icon" aria-hidden="true">
                {area.icons.map((icon) => (
                  <span key={icon} className="focus-icon-symbol">{icon}</span>
                ))}
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <Link to="/programs" className="focus-link">Read more</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
