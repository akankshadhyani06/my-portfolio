import React from 'react';
import './SocialLinks.css';

export default function SocialLinks({ showLabel = false, size = 'default' }) {
  const socialList = [
    {
      name: 'GitHub',
      url: 'https://github.com/akankshadhyani06',
      icon: '/assets/icon-github.svg',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/akankshadhyani2006',
      icon: '/assets/icon-linkedin.svg',
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/kEQJanNZ9a/',
      icon: '/assets/icon-leetcode-1.svg',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/akanksha.dhyani_?jplx=eWJ6OW1hb2lrdG0x',
      icon: '/assets/icon-instagram.svg',
    },
  ];

  return (
    <div className={`social-links-wrapper ${size}`}>
      {showLabel && <span className="social-label">Follow Me On</span>}
      <div className="social-icons-row">
        {socialList.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            title={item.name}
            aria-label={item.name}
          >
            <img src={item.icon} alt={item.name} />
          </a>
        ))}
      </div>
    </div>
  );
}
