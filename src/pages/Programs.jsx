import { Link } from 'react-router-dom';
import './Programs.css';

const programs = [
  {
    title: 'Youth Mentorship Initiative',
    description:
      "Connecting young people with experienced mentors who provide guidance, support, and wisdom to help navigate life's challenges and opportunities.",
    category: 'Mentorship',
    categoryClass: 'mentorship',
    icon: '🛠️',
  },
  {
    title: 'College Readiness Program',
    description:
      'Comprehensive preparation programs that equip students with the academic skills, knowledge, and confidence needed for higher education success.',
    category: 'Education',
    categoryClass: 'education',
    icon: '📖',
  },
  {
    title: 'Life Skills Academy',
    description:
      'Essential life skills training including financial literacy, communication, problem-solving, and leadership development for personal growth.',
    category: 'Community Development',
    categoryClass: 'community',
    icon: '🤝',
  },
  {
    title: 'Faith & Hope Initiative',
    description:
      'Spiritual development and faith-based guidance that provides a strong foundation for moral character and inner strength.',
    category: 'Spiritual Development',
    categoryClass: 'spiritual',
    icon: '🙏',
  },
];

const Programs = () => {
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
          <div className="programs-list-panel">
            <div className="programs-list-grid">
              {programs.map((program) => (
                <article
                  key={program.title}
                  className={`programs-list-card programs-list-card--${program.categoryClass}`}
                >
                  <div className="programs-list-card-body">
                    <div className="programs-list-card-top">
                      <div className="programs-list-icon" aria-hidden="true">
                        <span>{program.icon}</span>
                      </div>
                      <span
                        className={`programs-list-category programs-list-category--${program.categoryClass}`}
                      >
                        {program.category}
                      </span>
                    </div>
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                  </div>
                  <div className="programs-list-card-footer">
                    <Link to="/get-involved" className="programs-list-link">
                      Get Involved
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="programs-cta section-light">
        <div className="container">
          <div className="programs-cta-content">
            <div className="programs-cta-text">
              <h2>Ready to mark the difference?</h2>
              <p>
                Join us in transforming your legacy and helping others transform their lives
                and build stronger communities.
              </p>
            </div>
            <div className="programs-cta-actions">
              <Link to="/get-involved" className="btn btn-primary">
                Get Involved
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
