import React from 'react';
import './Projects.css';

export default function Projects() {
  const paceScreens = [
    { src: '/assets/pace-screen-2.png', alt: 'PACE Calorie Tracking' },
    { src: '/assets/pace-screen-4.png', alt: 'PACE Meal Logging' },
    { src: '/assets/pace-screen-1.png', alt: 'PACE Water Intake' },
    { src: '/assets/pace-screen-3.png', alt: 'PACE Progress Tracking' },
  ];

  return (
    <section id="projects" className="projects-section">
      {/* Banner Ribbon */}
      <div className="projects-banner-ribbon">
        <h2 className="banner-title">MY WORK ENCLUDES</h2>
      </div>

      <div className="projects-content">
        {/* Featured Project: PACE Mobile App */}
        <div className="featured-project-card">
          <div className="pace-visual-showcase">
            <div className="pace-screens-row">
              {paceScreens.map((screen, idx) => (
                <div key={idx} className={`pace-screen-wrap screen-${idx + 1}`}>
                  <img src={screen.src} alt={screen.alt} className="pace-screen-img" />
                </div>
              ))}
            </div>
          </div>

          <div className="pace-info-pane">
            <h3 className="project-title">PACE</h3>
            <p className="project-description">
              PACE is a weight-management mobile application designed to help users build
              healthier habits at their own pace. It combines calorie tracking, meal
              logging, water intake monitoring, progress tracking, and personalized
              insights into one simple, user-friendly experience.
            </p>

            <div className="project-actions">
              <a
                href="https://lnkd.in/p/g2X_VdP6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-small view-btn"
              >
                <span>View on</span>
                <img src="/assets/icon-linkedin.svg" alt="LinkedIn" className="action-icon" />
              </a>

              <a
                href="https://github.com/akankshadhyani06"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-small view-btn"
              >
                <span>View on</span>
                <img src="/assets/icon-github.svg" alt="GitHub" className="action-icon" />
              </a>
            </div>
          </div>
        </div>

        {/* Supporting Projects Grid */}
        <div className="supporting-projects-grid">
          {/* Tech Bias Poster */}
          <div className="supporting-project-card">
            <div className="card-media-wrapper">
              <img
                src="/assets/project-tech-bias.png"
                alt="Tech Bias Poster"
                className="project-cover-img"
              />
            </div>
            <div className="card-footer-info">
              <h4 className="supporting-title">Tech Bias</h4>
              <a
                href="https://www.instagram.com/akanksha.dhyani_?jplx=eWJ6OW1hb2lrdG0x"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-small view-btn"
              >
                <span>View on</span>
                <img src="/assets/icon-instagram.svg" alt="Instagram" className="action-icon" />
              </a>
            </div>
          </div>

          {/* Poster Designs */}
          <div className="supporting-project-card">
            <div className="card-media-wrapper">
              <img
                src="/assets/project-poster-cover.png"
                alt="Poster Designs"
                className="project-cover-img"
              />
            </div>
            <div className="card-footer-info">
              <h4 className="supporting-title">Poster Designs</h4>
              <a
                href="https://www.instagram.com/p/DahiHcdzeGU/?hvrq=Zmg0YjYzNm9seGE4"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-small view-btn"
              >
                <span>View on</span>
                <img src="/assets/icon-instagram.svg" alt="Instagram" className="action-icon" />
              </a>
            </div>
          </div>

          {/* Project yet to come */}
          <div className="supporting-project-card wide-card">
            <div className="card-media-wrapper">
              <img
                src="/assets/project-upcoming.png"
                alt="Project yet to come"
                className="project-cover-img"
              />
            </div>
            <div className="card-footer-info">
              <h4 className="supporting-title">Project yet to come</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
