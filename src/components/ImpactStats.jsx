import './ImpactStats.css';

const ImpactStats = () => {
  const stats = [
    {
      number: "100+",
      label: "Lives Transformed",
      description: "Individuals who have benefited from our programs"
    },
    {
      number: "50+",
      label: "Youth Mentored",
      description: "Young people connected with mentors"
    },
    {
      number: "50+",
      label: "Students Prepared",
      description: "Students ready for college success"
    },
    {
      number: "10+",
      label: "Community Partners",
      description: "Organizations working with us"
    }
  ];

  return (
    <section className="impact-stats section">
      <div className="container">
        <div className="section-header">
          <div className="promise-icon" aria-hidden="true">
            <span className="promise-icon-symbol">🌱</span>
          </div>
          <h2>Our Promise</h2>
          <p>
          We don't measure success only in numbers. We measure it in the confidence of a student who now sees college as possible, in the relationship 
          between a mentor and mentee that changes a trajectory, in communities that become stronger because people are investing in each other. 
          Our team is here to ensure that every young person we work with knows they are valued, capable, and worthy of support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
