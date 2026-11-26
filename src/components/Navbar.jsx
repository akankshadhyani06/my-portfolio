import React, { useState } from 'react';
import './Navbar.css';

export default function Navbar({ activeSection = 'home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const resumeUrl = `${import.meta.env.BASE_URL}assets/myresume(design).pdf`;

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'projects', label: 'PROJECT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleScroll = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-container">
      <nav className="navbar-pill">
        {/* Brand / Monogram Logo */}
        <div className="navbar-logo" onClick={() => handleScroll('home')}>
          <div className="logo-circle">
            <span className="logo-first">A.</span>
            <span className="logo-last">D</span>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Right Section: Nav Links grouped next to Resume Button */}
        <div className="navbar-right-group">
          {/* Navigation Links */}
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-visible' : ''}`}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="nav-item">
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => handleScroll(link.id)}
                  >
                    {link.label}
                    {isActive && (
                      <span className="active-indicator">
                        <img src="/assets/nav-active-line.svg" alt="" />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Resume Download CTA with Download Icon */}
          <div className="navbar-cta">
            <a
              href={resumeUrl}
              download="Akanksha_Dhyani_Resume.pdf"
              className="resume-download-btn"
              title="Download Akanksha Dhyani's Resume"
            >
              <svg
                className="resume-download-icon"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
