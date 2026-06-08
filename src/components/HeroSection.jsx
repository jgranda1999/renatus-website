import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Our vision is to transform legacies, not just lives
            </h1>
            <div className="hero-subtitle">
              <p>
                Empowering individuals through mentorship, college preparation, life skills, 
                faith, hope, and transformation. Building stronger communities one person at a time.
              </p>
              <Link to="/mission" className="hero-link">
                Read more
              </Link>
            </div>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get Involved
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
