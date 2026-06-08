import { Link } from 'react-router-dom';
import './FeaturedPrograms.css';

const FeaturedPrograms = () => {
  const programs = [
    {
      title: "Youth Mentorship Initiative",
      description: "Connecting young people with experienced mentors who provide guidance, support, and wisdom to help navigate life's challenges and opportunities.",
      impact: "500+ youth mentored"
    },
    {
      title: "College Readiness Program",
      description: "Comprehensive preparation programs that equip students with the academic skills, knowledge, and confidence needed for higher education success.",
      impact: "200+ students prepared"
    },
    {
      title: "Life Skills Academy",
      description: "Essential life skills training including financial literacy, communication, problem-solving, and leadership development for personal growth.",
      impact: "300+ participants"
    }
  ];

  return (
    <section className="featured-programs section-light">
      <div className="container">
        <div className="section-header">
          <h2>Selected programs and initiatives</h2>
        </div>
        
        <div className="programs-grid">
          {programs.map((program, index) => (
            <div key={index} className="program-card">
              <h3>{program.title}</h3>
              <p>{program.description}</p>
              <Link to="/programs" className="program-link">Read more</Link>
            </div>
          ))}
        </div>
        
        <div className="programs-footer">
          <Link to="/programs" className="btn btn-secondary">See all our programs</Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrograms;
