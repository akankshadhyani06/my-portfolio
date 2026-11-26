import React from 'react';
import SocialLinks from '../components/SocialLinks';
import './Hero.css';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const marqueeItems = [
    'WEB DEVELOPMENT',
    'ANDROID DEVELOPMENT',
    'USER INTERFACE',
    'UX DESIGNING',
    'COMPETITIVE PROGRAMMING',
  ];

  // Tripled list ensures the track is substantially wider than any 4K screen,
  // providing an infinitely smooth, gap-free marquee loop from 0 to -50%.
  const repeatedMarquee = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section id="home" className="hero-section">
      {/* Top Tagline matching Figma node 4080:46 */}
      <div className="hero-tagline">
        <span>BUILD · CREATE · EXPLORE · REPEAT</span>
      </div>

      {/* Hero Desktop Stage */}
      <div className="hero-stage">
        {/* LEFT: 4 Floating Staggered Badges shifted slightly towards left (Item 1) */}
        <div className="hero-badge badge-1">
          <span>Frontend Development</span>
        </div>
        <div className="hero-badge badge-2">
          <span>Real World Problem Solving</span>
        </div>
        <div className="hero-badge badge-3">
          <span>UI/UX Designing</span>
        </div>
        <div className="hero-badge badge-4">
          <span>Prototyping</span>
        </div>

        {/* LEFT: Social Links positioned safely above moving strip */}
        <div className="hero-social-block">
          <SocialLinks showLabel={true} />
        </div>

        {/* CENTRE: Decorative grey background shape with lower portion behind marquee (Item 2) */}
        <div className="hero-spiral-backdrop">
          <img src="/assets/hero-spiral.svg" alt="" aria-hidden="true" />
        </div>

        {/* CENTRE: Portrait ending exactly at bottom edge of moving strip */}
        <div className="hero-portrait-card">
          <img
            src="/assets/hero-portrait.png"
            alt="Akanksha Dhyani"
            className="hero-portrait-img"
          />
        </div>

        {/* CENTRE: Buttons pill - both turn black on hover (Item 8) */}
        <div className="hero-buttons-pill">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="pill-btn work-pill"
          >
            VIEW MY WORK →
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="pill-btn about-pill"
          >
            ABOUT ME →
          </button>
        </div>

        {/* RIGHT: Name Card with slightly decreased width (Item 9) & left-aligned greeting (Item 5) */}
        <div className="hero-name-card">
          <p className="hero-greeting">Hi ! I am</p>
          <h1 className="hero-name">
            Akanksha <span className="highlight-maroon">Dhyani</span>
          </h1>
        </div>

        {/* RIGHT: Introduction aligned beneath name card */}
        <div className="hero-bio">
          <p>
            I&apos;m a Computer Science student specializing in Artificial
            Intelligence and Machine Learning, passionate , about web
            development and creating digital experiences that blend
            technology with creativity.
          </p>
        </div>

        {/* Full-Viewport Width Marquee Strip with slower smooth loop (Item 3) */}
        <div className="hero-ticker-ribbon" title="Pause marquee on hover">
          <div className="ticker-track">
            <div className="ticker-group">
              {repeatedMarquee.map((item, idx) => (
                <React.Fragment key={`item-1-${idx}`}>
                  <span className="ticker-item">{item}</span>
                  <span className="ticker-bullet">•</span>
                </React.Fragment>
              ))}
            </div>
            <div className="ticker-group" aria-hidden="true">
              {repeatedMarquee.map((item, idx) => (
                <React.Fragment key={`item-2-${idx}`}>
                  <span className="ticker-item">{item}</span>
                  <span className="ticker-bullet">•</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Centered Tag directly below marquee matching Figma node 4080:86 */}
        <div className="hero-bottom-tag">
          <span>AIM/ML Enthusiast</span>
        </div>
      </div>
    </section>
  );
}
