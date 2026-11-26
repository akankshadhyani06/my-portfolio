import React from 'react';
import SocialLinks from '../components/SocialLinks';
import './Contact.css';

export default function Contact() {
  const emailAddress = 'akanshadhyani2006@gmail.com';

  return (
    <section id="contact" className="contact-section">
      {/* Item 9: Heading into exactly three lines: Let's build something / meaningful / TOGETHER */}
      <div className="contact-heading-group">
        <h2 className="contact-title-main">
          <span className="contact-line-1">Let’s build something</span>
          <span className="contact-line-2">meaningful</span>
          <span className="contact-line-3">TOGETHER</span>
        </h2>

        {/* Let's Connect CTA Button matching Figma node 4080:26-27 */}
        <div className="contact-cta-wrapper">
          <a href={`mailto:${emailAddress}`} className="btn-connect">
            <span>Let’s Connect</span>
            <span className="arrow-icon">→</span>
          </a>
        </div>

        {/* Social Icons row beneath the heading matching Figma node 4080:191-198 */}
        <div className="contact-social-row">
          <SocialLinks size="large" />
        </div>
      </div>

      {/* Bottom Composition: Left Contact Info Card & Right QR Code */}
      <div className="contact-cards-container">
        {/* Left Card: White rounded contact info card matching Figma node 4080:200 */}
        <div className="contact-details-card">
          <div className="contact-entries">
            <a href={`mailto:${emailAddress}`} className="contact-entry email-entry">
              <img src="/assets/icon-mail.png" alt="" className="entry-icon" />
              <span className="entry-text">{emailAddress}</span>
            </a>

            <div className="contact-entry location-entry">
              <img src="/assets/icon-location.png" alt="" className="entry-icon" />
              <span className="entry-text">Noida , Uttar Pradesh</span>
            </div>
          </div>
        </div>

        {/* Right Area: QR Code */}
        <div className="contact-qr-wrapper">
          <div className="qr-image-frame">
            <img src="/assets/qr-code.png" alt="Scan QR Code" className="qr-img" />
          </div>
        </div>
      </div>

      {/* Bottom subtle separator bar */}
      <div className="contact-bottom-bar" />

      <footer className="contact-copyright">
        © 2026 Akanksha Dhyani. All Rights Reserved.
      </footer>
    </section>
  );
}
