import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiHeart, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#home" className="footer-logo">{portfolioData.name}</a>
              <p className="footer-tagline">Turning ideas into reality through code</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
              </div>
              
              <div className="footer-column">
                <h4>Services</h4>
                <a href="#services">Web Development</a>
                <a href="#services">UI/UX Design</a>
                <a href="#services">Consulting</a>
                <a href="#services">Maintenance</a>
              </div>
              
              <div className="footer-column">
                <h4>Connect</h4>
                {Object.entries(portfolioData.socialLinks).map(([platform, url]) => (
                  <a key={platform} href={url} target="_blank" rel="noreferrer">
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="copyright">
              <p>
                © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
                Made with <FiHeart className="heart-icon" /> by {portfolioData.name.split(' ')[0]}
              </p>
            </div>
            
            <button className="back-to-top" onClick={scrollToTop}>
              <FiArrowUp />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--dark-color);
          color: white;
          padding: 60px 0 30px;
        }
        
        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 50px;
        }
        
        .footer-main {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 50px;
        }
        
        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .footer-logo {
          font-size: 1.8rem;
          font-weight: 700;
          color: white;
          text-decoration: none;
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .footer-tagline {
          font-size: 1rem;
          color: #94a3b8;
          line-height: 1.6;
        }
        
        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        
        .footer-column {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .footer-column h4 {
          font-size: 1.1rem;
          margin-bottom: 10px;
          color: white;
        }
        
        .footer-column a {
          color: #94a3b8;
          text-decoration: none;
          transition: var(--transition);
          font-size: 0.9rem;
        }
        
        .footer-column a:hover {
          color: white;
          padding-left: 5px;
        }
        
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 30px;
          border-top: 1px solid #334155;
        }
        
        .copyright {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.9rem;
          color: #94a3b8;
        }
        
        .heart-icon {
          color: #ef4444;
          animation: heartbeat 1.5s ease-in-out infinite;
        }
        
        .back-to-top {
          width: 50px;
          height: 50px;
          background: var(--gradient);
          border: none;
          border-radius: 50%;
          color: white;
          font-size: 1.2rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        
        .back-to-top:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        
        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }
        
        @media (max-width: 992px) {
          .footer-main {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          
          .footer-links {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 576px) {
          .footer-links {
            grid-template-columns: 1fr;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;