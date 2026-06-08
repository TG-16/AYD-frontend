import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="brand-icon">◆</span> AYD
          </Link>
          <p className="footer-tagline">
            Ask Your Database — serverless Postgres with hybrid search for apps and agents.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Product</h4>
            <Link to="/docs/introduction">Doc</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/register">Get Started</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#features">Features</a>
            <Link to="/docs/introduction">Documentation</Link>
            <Link to="/docs/api-keys">API Reference</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#security">Security</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} AYD. All rights reserved.</span>
        <div className="footer-legal">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
