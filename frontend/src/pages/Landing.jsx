import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">Turn Your Ideas Into Reality</h1>
            <p className="hero-subtitle">Share, Learn and Build Together</p>
            <Link to="/signup" className="hero-btn">Get Started</Link>
          </div>
          <div className="hero-right">
            <div className="illustration">
              <div className="illustration-circle"></div>
              <div className="illustration-text">
                <span className="bulb">💡</span>
                <p>Share Ideas</p>
                <p>🚀 Collaborate</p>
                <p>🎯 Innovate</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Why Choose IdeaHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Share Ideas</h3>
            <p>Post your innovative ideas and get feedback from the community</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Collaborate</h3>
            <p>Connect with like-minded people and work together</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Discuss</h3>
            <p>Comment and engage in meaningful discussions</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Learn</h3>
            <p>Explore ideas from students and professionals worldwide</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
