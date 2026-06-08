import './Programs.css';

const Programs = () => {
  const programs = [
    {
      title: "Youth Mentorship Initiative",
      description: "Connecting young people with experienced mentors who provide guidance, support, and wisdom to help navigate life's challenges and opportunities.",
      impact: "500+ youth mentored",
      status: "Active",
      category: "Mentorship"
    },
    {
      title: "College Readiness Program",
      description: "Comprehensive preparation programs that equip students with the academic skills, knowledge, and confidence needed for higher education success.",
      impact: "200+ students prepared",
      status: "Active",
      category: "Education"
    },
    {
      title: "Life Skills Academy",
      description: "Essential life skills training including financial literacy, communication, problem-solving, and leadership development for personal growth.",
      impact: "300+ participants",
      status: "Active",
      category: "Community Development"
    },
    {
      title: "Faith & Hope Initiative",
      description: "Spiritual development and faith-based guidance that provides a strong foundation for moral character and inner strength.",
      impact: "400+ participants",
      status: "Active",
      category: "Spiritual Development"
    },
    {
      title: "Community Transformation Project",
      description: "Holistic transformation programs that address the whole person, fostering lasting change and personal development.",
      impact: "150+ families served",
      status: "Active",
      category: "Community Development"
    },
    {
      title: "Team Development Program",
      description: "Training programs designed to develop leadership skills and empower individuals to become change agents in their communities.",
      impact: "100+ leaders trained",
      status: "Active",
      category: "Team Development"
    }
  ];

  const categories = ["All", "Mentorship", "Education", "Community Development", "Spiritual Development", "Team Development"];

  return (
    <div className="programs">
      <section className="programs-hero section-dark">
        <div className="container">
          <div className="programs-hero-content">
            <h1>Our Programs</h1>
            <p className="programs-subtitle">
              Discover the comprehensive programs and initiatives that are transforming 
              lives and building stronger communities across the region.
            </p>
          </div>
        </div>
      </section>

      <section className="programs-content section">
        <div className="container">
          <div className="programs-filter">
            <h2>Program Categories</h2>
            <div className="filter-buttons">
              {categories.map((category, index) => (
                <button key={index} className={`filter-btn ${index === 0 ? 'active' : ''}`}>
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="programs-grid">
            {programs.map((program, index) => (
              <div key={index} className="program-card">
                <div className="program-header">
                  <div className="program-category">{program.category}</div>
                  <div className="program-status">{program.status}</div>
                </div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="program-impact">
                  <strong>{program.impact}</strong>
                </div>
                <div className="program-actions">
                  <button className="btn btn-primary">Learn More</button>
                  <button className="btn btn-secondary">Get Involved</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="programs-cta section-light">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>
              Join us in transforming lives and building stronger communities. 
              Whether you're looking to volunteer, donate, or partner with us, 
              there are many ways to get involved.
            </p>
            <div className="cta-actions">
              <a href="/contact" className="btn btn-primary">Get Involved</a>
              <a href="/contact" className="btn btn-secondary">Contact Us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
