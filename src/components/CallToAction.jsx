import { Link } from 'react-router-dom';
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="call-to-action section">
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Ready to Make a Difference?</h2>
            <p>
              Join us in transforming legacies and empowering individuals. Whether you're 
              looking to be a mentee, volunteer, donate, or partner with us, there are many ways to get involved.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/get-involved" className="btn btn-primary">
              Get Involved
            </Link>
            <Link to="/mission" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
