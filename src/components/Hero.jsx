import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiDownload, FiMail } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="hero section fade-in">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h4 className="hero-subtitle">Hello, I'm</h4>
            <h1 className="hero-title">{portfolioData.name}</h1>
            <h2 className="hero-role">{portfolioData.title}</h2>
            <p className="hero-description">{portfolioData.about}</p>
            
            <div className="hero-buttons">
              <a href="#contact" className="btn">
                <FiMail /> Contact Me
              </a>
              <a href="/itp_resume.pdf" className="btn-outline" download>
                <FiDownload /> Download CV
              </a>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="image-wrapper">
              <div className="gradient-border">
                <div className="profile-image"></div>
              </div>
              <div className="floating-elements">
                <div className="floating-element" style={{top: '20%', left: '10%'}}>
                  <span>Java</span>
                </div>
                <div className="floating-element" style={{top: '60%', right: '10%'}}>
                  <span>React</span>
                </div>
                <div className="floating-element" style={{bottom: '20%', left: '20%'}}>
                  <span>MySQL</span>
                </div>
                {/* <div className="floating-element" style={{bottom: '60%', right: '10%'}}>
                  <span>MySQL</span>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          padding-top: 150px;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--primary-color);
          margin-bottom: 10px;
          font-weight: 600;
        }
        
        .hero-title {
          font-size: 3.5rem;
          color: var(--dark-color);
          margin-bottom: 10px;
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .hero-role {
          font-size: 1.5rem;
          color: var(--text-color);
          margin-bottom: 20px;
          font-weight: 500;
        }
        
        .hero-description {
          font-size: 1.1rem;
          color: var(--text-color);
          margin-bottom: 30px;
          line-height: 1.8;
        }
        
        .hero-buttons {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        
        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 30px;
          border: 2px solid var(--primary-color);
          color: var(--primary-color);
          text-decoration: none;
          border-radius: 30px;
          font-weight: 600;
          transition: var(--transition);
        }
        
        .btn-outline:hover {
          background: var(--primary-color);
          color: white;
          transform: translateY(-3px);
        }
        
        .hero-image {
          position: relative;
        }
        
        .image-wrapper {
          position: relative;
          width: 400px;
          height: 400px;
          margin: 0 auto;
        }
        
        .gradient-border {
          position: absolute;
          width: 100%;
          height: 100%;
          background: var(--gradient);
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation: morph 8s ease-in-out infinite;
        }
        
        .profile-image {
          position: absolute;
          top: 10px;
          left: 10px;
          right: 10px;
          bottom: 10px;
          background: linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), 
                      url('/images/profile.jpg');
          background-size: cover;
          background-position: center;
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation: morph 8s ease-in-out infinite 1s;
        }
        
        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
        
        .floating-element {
          position: absolute;
          background: white;
          padding: 10px 15px;
          border-radius: 20px;
          box-shadow: var(--shadow);
          animation: float 6s ease-in-out infinite;
          font-weight: 600;
          color: var(--primary-color);
        }
        
        .floating-element:nth-child(2) {
          animation-delay: 2s;
        }
        
        .floating-element:nth-child(3) {
          animation-delay: 4s;
        }
        
        @keyframes morph {
          0%, 100% {
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          }
          25% {
            border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%;
          }
          50% {
            border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%;
          }
          75% {
            border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @media (max-width: 992px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .hero-title {
            font-size: 2.5rem;
          }
          
          .image-wrapper {
            width: 300px;
            height: 300px;
          }
        }
        
        @media (max-width: 576px) {
          .hero-buttons {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;