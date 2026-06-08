import './OurStory.css';

const OurStory = () => {
  return (
    <div className="our-story">
      <section className="story-hero section-dark">
        <div className="container">
          <div className="story-hero-content">
            <h1>Our Story</h1>
            <p className="story-subtitle">
              Founded in 2021, the Renatus Foundation was born from a vision to transform 
              legacies, not just lives. Our journey began with a simple belief: every 
              individual has the potential for greatness when given the right support, 
              guidance, and opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="story-timeline section">
        <div className="container">
          <h2>Our Journey</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2021</div>
              <div className="timeline-content">
                <h3>Foundation Established</h3>
                <p>
                  The Renatus Foundation was officially established with a clear mission: 
                  to empower individuals through mentorship, education, and life skills 
                  development. Our founders recognized the need for comprehensive support 
                  systems in underserved communities.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2022</div>
              <div className="timeline-content">
                <h3>First Programs Launch</h3>
                <p>
                  We launched our inaugural mentorship program, connecting 50 young people 
                  with experienced mentors. This marked the beginning of our commitment 
                  to building lasting relationships and providing personalized guidance.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3>Expansion and Growth</h3>
                <p>
                  Our college readiness program was introduced, helping students prepare 
                  for higher education. We also expanded our life skills academy, reaching 
                  over 200 participants across multiple communities.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3>Community Partnerships</h3>
                <p>
                  We established partnerships with 25+ community organizations, schools, 
                  and businesses. This collaborative approach allowed us to reach more 
                  individuals and create a stronger support network.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-year">2025</div>
              <div className="timeline-content">
                <h3>Looking Forward</h3>
                <p>
                  Today, we continue to grow and evolve, always staying true to our 
                  founding principles while adapting to meet the changing needs of our 
                  communities. Our vision remains clear: transforming legacies, one 
                  person at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="story-values section-light">
        <div className="container">
          <h2>Our Founding Principles</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Community First</h3>
              <p>
                We believe that strong communities are built through genuine relationships 
                and mutual support. Every program we create is designed with community 
                needs at its core.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">💪</div>
              <h3>Empowerment</h3>
              <p>
                Our goal is to empower individuals to take control of their own futures. 
                We provide tools, knowledge, and support, but the transformation comes 
                from within each person.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Excellence</h3>
              <p>
                We strive for excellence in everything we do, from program design to 
                mentorship quality. Our commitment to high standards ensures lasting 
                impact for those we serve.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Faith & Hope</h3>
              <p>
                Faith and hope are the cornerstones of our approach. We believe in the 
                inherent worth and potential of every individual, regardless of their 
                circumstances or background.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="story-impact section">
        <div className="container">
          <div className="impact-content">
            <div className="impact-text">
              <h2>The Impact We've Made</h2>
              <p>
                Since our founding, we've seen remarkable transformations in the lives 
                of those we serve. From students who've gone on to college success to 
                individuals who've developed new life skills and confidence, our impact 
                extends far beyond numbers.
              </p>
              <p>
                But perhaps our greatest achievement is the ripple effect we've created. 
                Many of our program participants have gone on to become mentors themselves, 
                creating a cycle of positive change that continues to grow.
              </p>
            </div>
            <div className="impact-visual">
              <div className="impact-circle">
                <div className="circle-content">
                  <div className="circle-number">1,000+</div>
                  <div className="circle-label">Lives Transformed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
