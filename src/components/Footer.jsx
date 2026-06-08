import './Footer.css';
import renatusLionWhite from '../assets/images/renatus_lion_white.svg';
import facebookIcon from '../assets/images/facebook.png';
import linkedinIcon from '../assets/images/linkedin-icon-logo-png-transparent.png';
import instagramIcon from '../assets/images/instagram_PNG10.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img 
                src={renatusLionWhite} 
                alt="Renatus Foundation Logo" 
                className="footer-logo-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="logo-fallback" style={{display: 'none'}}>
                <div className="logo-text">
                  <h3>RENATUS</h3>
                  <div className="foundation-subtitle">FOUNDATION</div>
                </div>
              </div>
            </div>
            <p className="footer-description">
              The Renatus Foundation is an independent nonprofit organization. 
              We support philanthropic purposes through mentorship, education, 
              and community development programs.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/programs">Programs</a></li>
              <li><a href="/mission">Our Mission</a></li>
              <li><a href="/our-story">Our Story</a></li>
              <li><a href="/our-team">Our Team</a></li>
              <li><a href="/get-involved">Ways to Get Involved</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Focus Areas</h4>
            <ul className="footer-links">
              <li>Mentorship</li>
              <li>Education</li>
              <li>Community Development</li>
              <li>Life Skills</li>
              <li>Faith & Hope</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>Email: info@renatusfoundation.org</p>
              <p>Phone: +1 (973) 223-2047</p>
              <p>Address: 1 Washington Ave Blg 16 APT 9A<br />Morristown, NJ 07960</p>
            </div>
            <div className="social-links">
              <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <img src={facebookIcon} alt="" className="social-icon" />
              </a>
              <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <img src={linkedinIcon} alt="" className="social-icon" />
              </a>
              <a
                href="https://www.instagram.com/renatusfoundation?igsh=MTVmeTNpaDI0cnZnZQ=="
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={instagramIcon} alt="" className="social-icon" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2021-2025 Renatus Foundation. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/accessibility">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
