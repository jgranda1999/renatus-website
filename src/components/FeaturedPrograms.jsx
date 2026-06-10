import { Link } from 'react-router-dom';
import './FeaturedPrograms.css';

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

const FeaturedPrograms = () => {
  return (
    <section className="featured-programs">
      <div className="container">
        <div className="featured-programs-header">
          <h2>Selected programs and initiatives</h2>
          <p>
            A snapshot of the work we do every day — explore the full list on our
            programs page.
          </p>
        </div>

        <ul className="featured-programs-list">
          {programs.map((program) => (
            <li
              key={program.title}
              className={`featured-programs-item featured-programs-item--${program.categoryClass}`}
            >
              <Link to="/programs" className="featured-programs-item-link">
                <div className="featured-programs-item-icon" aria-hidden="true">
                  <span>{program.icon}</span>
                </div>
                <div className="featured-programs-item-content">
                  <span className="featured-programs-item-category">
                    {program.category}
                  </span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                </div>
                <span className="featured-programs-item-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="featured-programs-footer">
          <Link to="/programs" className="btn btn-secondary">
            See all our programs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrograms;
