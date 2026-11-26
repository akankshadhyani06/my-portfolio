import React, { useState, useEffect } from 'react';
import './About.css';

const ROTATING_WORDS = ['DESIGNING', 'CREATING', 'CODING', 'BUILDING'];

export default function About() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prevIndex) => (prevIndex + 1) % ROTATING_WORDS.length);
    }, 1300);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        {/* Left Column: Biography Narrative */}
        <div className="about-left">
          <div className="about-header">
            <h2 className="about-title">About me</h2>
            <p className="about-subtitle">WHO AM I ?</p>
          </div>

          <div className="about-bio-text">
            <p>
              I&apos;m Akanksha Dhyani, a Computer Science student specializing in
              Artificial Intelligence and Machine Learning at JSS University, Noida.
            </p>
            <p>
              I enjoy developing web and mobile applications and creating interfaces that
              balance functionality with thoughtful design. I love experimenting with new
              ideas, solving problems through code, and turning concepts into digital
              experiences.
            </p>
          </div>

          {/* Rotating words with static 'I Love' */}
          <div className="about-passion-bar">
            <span className="passion-lead">I Love</span>
            <span className="rotating-words-box" aria-live="polite">
              <span key={ROTATING_WORDS[wordIndex]} className="rotating-word">
                {ROTATING_WORDS[wordIndex]}
              </span>
            </span>
          </div>
        </div>

        {/* Right Column: Educational & Interest Cards */}
        <div className="about-right">
          {/* Education Card */}
          <div className="about-info-card">
            <h3 className="card-badge-title">MY EDUCATION</h3>
            <div className="card-details">
              <p className="primary-line">BACHELOR OF TECHNOLOGY 2024 - 2028</p>
              <p className="secondary-line">Computer Science Engineering (AIML)</p>
              <p className="tertiary-line">JSS University, Noida</p>
            </div>
          </div>

          {/* Schooling Card */}
          <div className="about-info-card">
            <h3 className="card-badge-title">MY SCHOOLING</h3>
            <div className="card-details">
              <p className="primary-line">KV - AIR FORCE ACADEMY</p>
              <p className="secondary-line">DUNDIGAL HYDERABAD</p>
              <p className="tertiary-line score-highlight">85%</p>
            </div>
          </div>

          {/* Major Interests Card */}
          <div className="about-info-card">
            <h3 className="card-badge-title">MAJOR INTERESTS</h3>
            <div className="card-details">
              <p className="interests-line">
                UI/UX Designing · 3D Modelling · Digital Creativity · Problem solving ·
                Creative Coding
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
