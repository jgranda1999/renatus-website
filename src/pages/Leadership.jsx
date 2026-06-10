import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import './Leadership.css';
import walmer from '../assets/images/walmer_granda_acaro.jpg';
import jonathan from '../assets/images/jonathan_granda_acaro.jpg';
import jennifer from '../assets/images/jennifer_granda_acaro.png';
import john from '../assets/images/john_cumming_iii.jpg';
import paula from '../assets/images/paula_ruiz.jpg';

const leadership = [
  {
    name: 'Walmer Granda Acaro',
    title: 'Executive Director',
    bio: 'Walmer is the driving force behind the Renatus Foundation, bringing a passion for education, community empowerment, and systems-level thinking to everything he does. As a co-founder of the Morristown Mentorship Program and a student of Information Science at Columbia University, he has dedicated his career to opening doors for first-generation and low-income students. His background in data analytics and consulting sharpens his ability to build programs that create real, measurable change. Walmer believes that transforming legacies starts with showing up — consistently and with purpose.',
    image: walmer,
    expertise: ['Education', 'Community Empowerment', 'Data Analytics'],
  },
  {
    name: 'Jonathan Granda Acaro',
    title: 'Program Director',
    bio: "Jonathan leads the design and execution of the Renatus Foundation's programs, bringing both technical expertise and a genuine heart for service. A Computer Science student at the University of Notre Dame specializing in AI, cybersecurity, and full-stack development, he understands how to build systems that scale and serve. His experience with startups, research, and nonprofits gives him a unique perspective on innovation in the social impact space. Jonathan is committed to creating programs that are not only effective today but built to grow with the communities they serve.",
    image: jonathan,
    expertise: ['Program Design', 'AI & Technology', 'Social Impact Innovation'],
  },
  {
    name: 'Jennifer Granda Acaro',
    title: 'Director of Partnerships & Outreach',
    bio: "Jennifer brings a scientist's rigor and a community advocate's heart to her role at the Renatus Foundation. As an R&D Associate at Pfizer with a background in biomolecular science and genetics research from NYU Tandon and Mount Sinai, she knows firsthand the power of access, mentorship, and opportunity. Her own journey through competitive STEM programs deeply informs her commitment to expanding pathways for underrepresented students. Jennifer is passionate about connecting the Foundation with partners who share a vision for a more equitable future.",
    image: jennifer,
    expertise: ['Partnerships', 'STEM Research', 'Mentorship'],
  },
  {
    name: 'John Cumming III',
    title: 'Director of Finance & Development',
    bio: 'John brings a sharp financial mind and a commitment to community to his role at the Renatus Foundation. As a Capital Markets Associate at JLL with a background in economics and philosophy from Colgate University, he understands how strategic investment drives long-term growth — in real estate and in people. His experience in commercial real estate and debt and equity placement positions him to help the Foundation build a sustainable financial foundation. John believes that strong communities are built through intentional investment and genuine relationships.',
    image: john,
    expertise: ['Finance & Development', 'Capital Markets', 'Strategic Investment'],
  },
  {
    name: 'Paula Ruiz',
    title: 'Director of Community Engagement',
    bio: 'Paula is the connector at the heart of the Renatus Foundation, dedicated to building inclusive environments where every person feels seen and supported. A Business Management student at Seton Hall University with a Dean\'s List record and hands-on experience in staff training and cross-cultural communication, she brings warmth and professionalism to everything she does. Bilingual in English and Spanish, Paula is especially passionate about reaching and uplifting communities that are often overlooked. She believes that true transformation happens when people are met with dignity, care, and opportunity.',
    image: paula,
    expertise: ['Community Engagement', 'Bilingual Outreach', 'Inclusive Leadership'],
  },
];

const LeaderRow = ({ leader, index }) => {
  const [ref, isInView] = useInView();
  const isReverse = index % 2 === 1;

  return (
    <article
      ref={ref}
      className={`leader-row ${isReverse ? 'leader-row--reverse' : ''} ${isInView ? 'is-visible' : ''}`}
    >
      <div className="leader-row-photo">
        <div className="leader-photo-frame">
          <img src={leader.image} alt={leader.name} className="leader-photo" />
        </div>
      </div>
      <div className="leader-row-bio">
        <h3>{leader.name}</h3>
        <h4>{leader.title}</h4>
        <p className="leader-bio">{leader.bio}</p>
        <div className="leader-expertise">
          <h5>Areas of Expertise</h5>
          <div className="expertise-tags">
            {leader.expertise.map((skill) => (
              <span key={skill} className="expertise-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

const Leadership = () => {
  const [headerRef, headerInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="leadership">
      <section className="leadership-hero section-dark">
        <div className="container">
          <div className="leadership-hero-content">
            <h1>Our Team</h1>
            <p className="leadership-subtitle">
              Meet the dedicated individuals who guide our mission and ensure that every
              program we offer meets the highest standards of excellence and impact.
            </p>
          </div>
        </div>
      </section>

      <section className="leadership-team section">
        <div className="container">
          <h2
            ref={headerRef}
            className={`leadership-team-heading ${headerInView ? 'is-visible' : ''}`}
          >
            Team Members
          </h2>
          <div className="team-list">
            {leadership.map((leader, index) => (
              <LeaderRow key={leader.name} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="leadership-cta section-light">
        <div className="container">
          <div
            ref={ctaRef}
            className={`leadership-cta-panel ${ctaInView ? 'is-visible' : ''}`}
          >
            <div className="leadership-cta-icon" aria-hidden="true">
              <span>🤝</span>
            </div>
            <div className="leadership-cta-content">
              <div className="leadership-cta-text">
                <h2>Help Us Grow Our Team</h2>
                <p>
                  Great missions are built by great people. We&apos;re always looking for
                  experienced mentors and passionate leaders who want to guide the next
                  generation, share their expertise, and help expand the reach of our
                  programs. Whether you have an hour a week or skills to offer at the
                  leadership level — we want to hear from you.
                </p>
              </div>
              <div className="leadership-cta-actions">
                <Link to="/get-involved" className="btn btn-primary">
                  Become a Mentor
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Join Our Leadership
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
