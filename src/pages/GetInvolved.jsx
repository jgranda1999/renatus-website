import { Link } from 'react-router-dom';
import './GetInvolved.css';

const GetInvolved = () => {
  const involvementOptions = [
    {
      title: "Volunteer",
      icon: "🤝",
      description: "Join our team of dedicated volunteers and make a direct impact in your community. We have opportunities for mentors, tutors, and event volunteers.",
      benefits: [
        "Make a direct impact in your community",
        "Develop new skills and experiences",
        "Build meaningful relationships",
        "Flexible time commitments"
      ],
      requirements: [
        "Background check required",
        "Commitment to our mission",
        "Reliable and punctual",
        "Passion for helping others"
      ]
    },
    {
      title: "Mentor",
      icon: "🎓",
      description: "Become a mentor and help guide someone on their journey to success. Share your experience and wisdom to make a lasting difference.",
      benefits: [
        "Transform someone's life",
        "Share your expertise",
        "Build lasting relationships",
        "Personal fulfillment"
      ],
      requirements: [
        "Minimum 1 year commitment",
        "Professional experience",
        "Strong communication skills",
        "Background check required"
      ]
    },
    {
      title: "Donate",
      icon: "💝",
      description: "Support our mission with a financial contribution. Every donation helps us reach more individuals and create greater impact in our communities.",
      benefits: [
        "Tax-deductible contributions",
        "Direct impact on programs",
        "Regular impact reports",
        "Recognition opportunities"
      ],
      requirements: [
        "Any amount welcome",
        "One-time or recurring",
        "Corporate matching available",
        "Transparent reporting"
      ]
    },
    {
      title: "Partner",
      icon: "🏢",
      description: "Partner with us to expand our reach and impact. We work with businesses, schools, and organizations to create meaningful change.",
      benefits: [
        "Expand your community impact",
        "Employee engagement opportunities",
        "Brand association with positive change",
        "Custom partnership programs"
      ],
      requirements: [
        "Alignment with our mission",
        "Commitment to collaboration",
        "Resource sharing",
        "Long-term partnership"
      ]
    }
  ];

  return (
    <div className="get-involved">
      <section className="get-involved-hero section-dark">
        <div className="container">
          <div className="get-involved-hero-content">
            <h1>Ways to Get Involved</h1>
            <p className="get-involved-subtitle">
              Join us in transforming legacies and empowering individuals. There are many 
              ways to make a difference in your community and help us create lasting positive change.
            </p>
          </div>
        </div>
      </section>

      <section className="involvement-options section">
        <div className="container">
          <div className="section-header">
            <h2>How You Can Help</h2>
            <p>
              Choose the way that best fits your interests, skills, and availability. 
              Every contribution, no matter the size, makes a meaningful difference.
            </p>
          </div>
          
          <div className="options-grid">
            {involvementOptions.map((option, index) => (
              <div key={index} className="option-card">
                <div className="option-header">
                  <div className="option-icon">{option.icon}</div>
                  <h3>{option.title}</h3>
                </div>
                <p className="option-description">{option.description}</p>
                
                <div className="option-details">
                  <div className="benefits-section">
                    <h4>Benefits</h4>
                    <ul className="benefits-list">
                      {option.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="requirements-section">
                    <h4>Requirements</h4>
                    <ul className="requirements-list">
                      {option.requirements.map((requirement, reqIndex) => (
                        <li key={reqIndex}>{requirement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="option-actions">
                  <Link to="/contact" className="btn btn-primary">
                    Get Started
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="get-involved-stats section-light">
        <div className="container">
          <div className="stats-content">
            <h2>Our Impact</h2>
            <p>
              See the difference we're making together in our communities. 
              Your involvement helps us reach more people and create greater impact.
            </p>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">1,000+</div>
                <div className="stat-label">Lives Transformed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Active Volunteers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">200+</div>
                <div className="stat-label">Mentorship Matches</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Community Partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="get-started section">
        <div className="container">
          <div className="get-started-content">
            <h2>Ready to Get Started?</h2>
            <p>
              Take the first step towards making a difference. Contact us today to learn 
              more about how you can get involved and start transforming lives in your community.
            </p>
            <div className="get-started-actions">
              <Link to="/contact" className="btn btn-primary">
                Contact Us Today
              </Link>
              <Link to="/programs" className="btn btn-secondary">
                View Our Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
