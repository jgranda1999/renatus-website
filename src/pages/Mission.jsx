import { Link } from 'react-router-dom';
import './Mission.css';

const Mission = () => {
  return (
    <div className="mission">
      <section className="mission-hero section-dark">
        <div className="container">
          <div className="mission-hero-content">
            <h1>Our Mission</h1>
            <p className="mission-subtitle">
              To transform legacies, not just lives, by empowering individuals through 
              comprehensive mentorship, education, life skills development, and faith-based 
              guidance that creates lasting positive change in communities.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-statement section">
        <div className="container">
          <div className="statement-content">
            <div className="statement-text">
              <h2>Our Vision</h2>
              <p>
                We envision a world where every individual has access to the support, 
                guidance, and opportunities they need to reach their full potential. 
                Through our faith-based comprehensive approach to personal development, we aim to 
                create a ripple effect of positive change that transforms not just 
                individual lives, but entire communities.
              </p>
              <p>
                Our vision extends beyond immediate assistance to long-term transformation. 
                We believe that by investing in people today, we're building stronger, 
                more resilient communities for tomorrow.
              </p>
            </div>
            <div className="statement-visual">
              <div className="mission-circle">
                <div className="circle-content">
                  <div className="mission-icon">🔄</div>
                  <div className="mission-label">Transformation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-values section-light">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">🙏</div>
              <h3>Faith</h3>
              <p>
                We believe in the power of faith and hope as our anchors, and we are committed to sharing this with others.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>
                We strive for excellence in everything we do, continuously improving 
                our programs and services to maximize impact.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">❤️</div>
              <h3>Compassion</h3>
              <p>
                We approach every individual with empathy, understanding, and genuine 
                care for their well-being and success.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🤲</div>
              <h3>Service</h3>
              <p>
                We are committed to serving others selflessly, putting the needs of 
                our community members above our own interests.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🌟</div>
              <h3>Hope</h3>
              <p>
                We believe in the power of hope and possibility, inspiring others to 
                see beyond their current circumstances.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Collaboration</h3>
              <p>
                We work together with community partners, volunteers, and participants 
                to achieve shared goals and lasting impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-approach section">
        <div className="container">
          <h2>Our Approach</h2>
          <div className="approach-content">
            <div className="approach-text">
              <h3>Holistic Development</h3>
              <p>
                We believe that true transformation requires addressing the whole person. 
                Our programs integrate academic support, life skills training, spiritual 
                development, and emotional well-being to create comprehensive growth.
              </p>
              
              <h3>Relationship-Centered</h3>
              <p>
                At the heart of our mission is the power of relationships. We build 
                meaningful connections between mentors and mentees, creating lasting 
                bonds that extend far beyond our programs.
              </p>
              
              <h3>Community-Focused</h3>
              <p>
                We recognize that individual success is deeply connected to community 
                health. Our programs are designed to strengthen not just individuals, 
                but the communities they call home.
              </p>
            </div>
            <div className="approach-visual">
              <div className="approach-diagram">
                <div className="diagram-center">
                  <div className="center-icon">👤</div>
                  <div className="center-label">Individual</div>
                </div>
                <div className="diagram-ring">
                  <div className="ring-item">Mentorship</div>
                  <div className="ring-item">Education</div>
                  <div className="ring-item">Life Skills</div>
                  <div className="ring-item">Faith</div>
                  <div className="ring-item">Hope</div>
                  <div className="ring-item">Community</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-cta section-light">
        <div className="container">
          <div className="mission-cta-content">
            <div className="mission-cta-text">
              <h2>Ready to Be Part of the Mission?</h2>
              <p>
                Our mission comes to life through people like you — mentees, mentors, volunteers,
                partners, and supporters who believe in transforming legacies, not just lives.
                Take the next step and help us build stronger communities together.
              </p>
            </div>
            <div className="mission-cta-actions">
              <Link to="/get-involved" className="btn btn-primary">
                Get Involved
              </Link>
              <Link to="/programs" className="btn btn-secondary">
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mission;
