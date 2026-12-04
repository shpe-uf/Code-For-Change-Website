import React, { useState } from 'react';
import { Icon } from 'semantic-ui-react';
import { FaDiscord, FaInstagram, FaLink } from 'react-icons/fa';
import './NavBar.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (section) => {
    scrollToSection(section);
    setMobileOpen(false);
  };

  const socialLinks = (
    <>
      <a href="https://discord.gg/sEYsc4UGet" target="_blank" rel="noopener noreferrer" aria-label="Discord">
        <FaDiscord className="nav-icon" size={24} />
      </a>
      <a href="https://www.instagram.com/shpe.code4change/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <FaInstagram className="nav-icon" size={24} />
      </a>
      <a href="https://linktr.ee/shpe.code4change" target="_blank" rel="noopener noreferrer" aria-label="Linktree">
        <FaLink className="nav-icon" size={24} />
      </a>
    </>
  );

  return (
    <nav className="navbar-root">
      <div className="navbar-bar">
        <div className="nav-container">
          {/* Desktop: Social Icons + Links */}
          <div className="desktop-links">
            <div className="desktop-socials">
              {socialLinks}
            </div>
            <button type="button" className="nav-link" onClick={() => handleNavClick('about')}>About</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('tracks')}>Tracks</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('qna')}>FAQ</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('sponsors')}>Sponsors</button>
            <a
              className="ui orange button"
              href="https://events.mlh.com/events/15885-code-for-change-2027"
              target="_blank"
              rel="noopener noreferrer"
            >
              Register
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileOpen ? 'close' : 'bars'} size="large" />
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className={`mobile-dropdown ${mobileOpen ? 'open' : ''}`}>
          <div className="mobile-dropdown-inner">
            <button type="button" className="nav-link" onClick={() => handleNavClick('about')}>About</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('tracks')}>Tracks</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('qna')}>FAQ</button>
            <button type="button" className="nav-link" onClick={() => handleNavClick('sponsors')}>Sponsors</button>
            <a
              className="ui orange button"
              href="https://events.mlh.io/events/15885-code-for-change"
              target="_blank"
              rel="noopener noreferrer"
            >
              Register
            </a>

            <div className="mobile-socials">
              {socialLinks}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
