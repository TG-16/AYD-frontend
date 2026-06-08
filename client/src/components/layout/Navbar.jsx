import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import * as Icons from '../ui/Icons';
import '../../styles/navbar.css';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon"><Icons.Logo size={24} /></span>
          <span className="brand-text">AYD</span>
        </Link>

        <nav className={`navbar-nav ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/docs" className="nav-link" onClick={() => setMenuOpen(false)}>
            Doc
          </NavLink>
          <NavLink to="/pricing" className="nav-link" onClick={() => setMenuOpen(false)}>
            Pricing
          </NavLink>
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>
                Log in
              </NavLink>
              <Button href="/register" variant="primary" size="sm">
                Get started
              </Button>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
                Dashboard
              </NavLink>
              <Button onClick={logout} variant="ghost" size="sm">
                Log out
              </Button>
            </>
          )}
        </nav>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
