import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>About IdeaShare</h4>
          <p>A platform where students turn ideas into reality through collaboration and innovation.</p>
          <div className="social-icons">
            <div className="social-icon">
              <span>f</span>
            </div>
            <div className="social-icon">
              <span>𝕏</span>
            </div>
            <div className="social-icon">
              <span>in</span>
            </div>
            <div className="social-icon">
              <span>ig</span>
            </div>
          </div>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/dashboard">Explore Ideas</Link>
          <Link to="/add-idea">Add New Idea</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <a href="mailto:support@ideashare.com">support@ideashare.com</a>
          <a href="tel:+1234567890">+1 (234) 567-890</a>
          <p>Made with ❤️ for students</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 IdeaShare. All rights reserved. Built for Hackathon.</p>
      </div>
    </footer>
  );
};

export default Footer;
