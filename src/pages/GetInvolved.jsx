import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import './GetInvolved.css';

const involvementOptions = [
  {
    title: 'Be a Mentee',
    categoryClass: 'mentee',
    icon: '🌱',
    description:
      'Ready to grow? Join as a mentee and connect with mentors, resources, and a community invested in your success.',
    highlights: ['Mentor support', 'Learning community', 'Resources & opportunities'],
  },
  {
    title: 'Become a Mentor',
    categoryClass: 'mentor',
    icon: '🎓',
    description:
      'Share your experience and walk alongside someone on their journey. A little guidance can change a life trajectory.',
    highlights: ['Transform a life', 'Share your expertise', 'Flexible commitment'],
  },
  {
    title: 'Donate',
    categoryClass: 'donate',
    icon: '💝',
    description:
      'Support our mission with a financial contribution. Every gift helps us reach more people and deepen our impact.',
    highlights: ['Tax-deductible giving', 'Direct program impact', 'Transparent reporting'],
  },
  {
    title: 'Partner With Us',
    categoryClass: 'partner',
    icon: '🏢',
    description:
      'Schools, businesses, and organizations — partner with us to expand reach and create meaningful change together.',
    highlights: ['Employee engagement', 'Custom programs', 'Shared mission'],
  },
];

const InvolveCard = ({ option, index }) => {
  const [ref, isInView] = useInView();

  return (
    <article
      ref={ref}
      className={`involve-card involve-card--${option.categoryClass} ${isInView ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="involve-card-icon" aria-hidden="true">
        <span>{option.icon}</span>
      </div>
      <h3>{option.title}</h3>
      <p>{option.description}</p>
      <ul className="involve-highlights">
        {option.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link to="/contact" className="involve-card-link">
        Get Started
      </Link>
    </article>
  );
};

const GetInvolved = () => {
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="get-involved">
      <section className="get-involved-hero section-dark">
        <div className="container">
          <div className="get-involved-hero-content">
            <h1>Ways to Get Involved</h1>
            <p className="get-involved-subtitle">
              Join us in transforming legacies and empowering individuals. There are many
              ways to make a difference in your community and help us create lasting positive
              change.
            </p>
          </div>
        </div>
      </section>

      <section className="involve-content section">
        <div className="container">
          <div className="involve-panel">
            <div className="involve-panel-intro">
              <h2>How You Can Help</h2>
              <p>
                Choose the path that fits your interests, skills, and availability. Every
                contribution — big or small — makes a meaningful difference.
              </p>
            </div>

            <div className="involve-grid">
              {involvementOptions.map((option, index) => (
                <InvolveCard key={option.title} option={option} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="involve-cta section-light">
        <div className="container">
          <div ref={ctaRef} className={`involve-cta-panel ${ctaInView ? 'is-visible' : ''}`}>
            <div className="involve-cta-icon" aria-hidden="true">
              <span>🤝</span>
            </div>
            <div className="involve-cta-content">
              <div className="involve-cta-text">
                <h2>Ready to Get Started?</h2>
                <p>
                  Take the first step toward making a difference. Reach out today and
                  we&apos;ll help you find the best way to get involved and start
                  transforming lives in your community.
                </p>
              </div>
              <div className="involve-cta-actions">
                <Link to="/contact" className="btn btn-primary">
                  Contact Us Today
                </Link>
                <Link to="/programs" className="btn btn-secondary">
                  View Our Programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
