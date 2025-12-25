import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiTwitter, FiCodepen } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <div className="nav-container">
            <a href="#home" className="logo">{portfolioData.name}</a>
            
            <div className="nav-links">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="social-icons">
              <a href={portfolioData.socialLinks.github} target="_blank" rel="noreferrer">
                <FiGithub />
              </a>
              <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin />
              </a>
              <a href={portfolioData.socialLinks.twitter} target="_blank" rel="noreferrer">
                <FiTwitter />
              </a>
              <a href={portfolioData.socialLinks.codepen} target="_blank" rel="noreferrer">
                <FiCodepen />
              </a>
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="mobile-menu">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--dark-color);
          text-decoration: none;
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .nav-links {
          display: flex;
          gap: 30px;
        }
        
        .nav-link {
          color: var(--text-color);
          text-decoration: none;
          font-weight: 500;
          transition: var(--transition);
          position: relative;
        }
        
        .nav-link:hover {
          color: var(--primary-color);
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          background: var(--gradient);
          bottom: -5px;
          left: 0;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .social-icons {
          display: flex;
          gap: 15px;
        }
        
        .social-icons a {
          color: var(--text-color);
          font-size: 1.2rem;
          transition: var(--transition);
        }
        
        .social-icons a:hover {
          color: var(--primary-color);
          transform: translateY(-3px);
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: var(--dark-color);
          cursor: pointer;
        }
        
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 15px;
          padding: 20px 0;
          border-top: 1px solid #e2e8f0;
        }
        
        .mobile-nav-link {
          color: var(--text-color);
          text-decoration: none;
          font-weight: 500;
          padding: 10px 0;
          transition: var(--transition);
        }
        
        .mobile-nav-link:hover {
          color: var(--primary-color);
          padding-left: 10px;
        }
        
        @media (max-width: 768px) {
          .nav-links, .social-icons {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .mobile-menu {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;