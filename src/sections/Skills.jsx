import React from 'react';
import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      title: 'DEVELOPMENT',
      description: 'Turning ideas into functional digital experiences',
      skills: ['C++', 'HTML', 'CSS', 'SQL', 'Python', 'FLUTTER', 'JS'],
      image: '/assets/skill-dev-3d.png',
      imageAlt: 'Development 3D icon',
    },
    {
      title: 'UI / UX & DESIGN',
      description: 'Creating interfaces that balance aesthetics with usability.',
      skills: ['Figma', 'UI/UX', '3D Modeling', 'Prototyping', 'Wireframing'],
      image: '/assets/skill-design-3d.png',
      imageAlt: 'Design 3D icon',
    },
    {
      title: 'CORE CONCEPTS',
      description: 'Understanding the foundations behind technology.',
      skills: ['DBMS', 'DSA', 'CN', 'AI', 'ML', 'OOPs'],
      image: '/assets/skill-concepts-3d.png',
      imageAlt: 'Core Concepts 3D icon',
    },
    {
      title: 'BEYOND CODE',
      description: 'The creative side of how I approach problems.',
      skills: ['Communication', 'Problem Solving', 'Presentation'],
      image: '/assets/skill-beyond-3d.png',
      imageAlt: 'Beyond Code 3D icon',
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-header">
        <h2 className="skills-title">
          MY SKILL<span className="highlight-maroon">SET</span>
        </h2>
      </div>

      <div className="skills-cards-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-category-card">
            <h3 className="category-title">{cat.title}</h3>

            <div className="category-divider">
              <img src="/assets/skill-divider-line.svg" alt="" aria-hidden="true" />
            </div>

            <p className="category-subtitle">{cat.description}</p>

            <div className="skill-pills-wrap">
              {cat.skills.map((skill, sIdx) => (
                <span key={sIdx} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div className="category-3d-asset">
              <img src={cat.image} alt={cat.imageAlt} className="cat-img" />
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Statement matching Figma node 4080:182 & 4080:190 */}
      <div className="skills-philosophy">
        <h3 className="philosophy-title">Why teams bring me in</h3>
        <blockquote className="philosophy-quote">
          &ldquo;The job is rarely &ldquo;ship faster.&rdquo; It is usually &ldquo;ship clearly,
          make it measurable and do not break the things that users trust.&rdquo;&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
