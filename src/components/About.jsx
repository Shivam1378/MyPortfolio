import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiBriefcase, FiCalendar, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="about section fade-in">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-info">
            <div className="info-grid">
              <div className="info-item">
                <FiBriefcase className="info-icon" />
                <div>
                  <h4>Experience</h4>
                  <p>Fresher</p>
                </div>
              </div>
              
              <div className="info-item">
                <FiCalendar className="info-icon" />
                <div>
                  <h4>Availability</h4>
                  <p>Open to Work</p>
                </div>
              </div>
              
              <div className="info-item">
                <FiMapPin className="info-icon" />
                <div>
                  <h4>Location</h4>
                  <p>{portfolioData.location}</p>
                </div>
              </div>
              
              <div className="info-item">
                <FiMail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>{portfolioData.email}</p>
                </div>
              </div>
              
              <div className="info-item">
                <FiPhone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <p>{portfolioData.phone}</p>
                </div>
              </div>
            </div>
            
            <p className="about-text">{portfolioData.about}</p>
          </div>
          
          <div className="timeline">
            <h3 className="timeline-title">Experience & Education</h3>
            
            <div className="timeline-items">
              <div className="timeline-section">
                <h4>Experience</h4>
                {portfolioData.experience.map((exp, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-date">{exp.year}</div>
                    <div className="timeline-content">
                      <h5>{exp.role}</h5>
                      <p>{exp.company}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="timeline-section">
                <h4>Education</h4>
                {portfolioData.education.map((edu, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-date">{edu.year}</div>
                    <div className="timeline-content">
                      <h5>{edu.degree}</h5>
                      <p>{edu.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .info-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: white;
          border-radius: 10px;
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .info-item:hover {
          transform: translateY(-5px);
        }
        
        .info-icon {
          font-size: 1.5rem;
          color: var(--primary-color);
        }
        
        .info-item h4 {
          font-size: 0.9rem;
          color: var(--text-color);
          margin-bottom: 5px;
        }
        
        .info-item p {
          font-size: 1rem;
          font-weight: 600;
          color: var(--dark-color);
        }
        
        .about-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-color);
        }
        
        .timeline {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: var(--shadow);
        }
        
        .timeline-title {
          font-size: 1.5rem;
          margin-bottom: 30px;
          color: var(--dark-color);
        }
        
        .timeline-section {
          margin-bottom: 30px;
        }
        
        .timeline-section h4 {
          font-size: 1.2rem;
          color: var(--primary-color);
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e2e8f0;
        }
        
        .timeline-item {
          display: flex;
          margin-bottom: 20px;
          position: relative;
          padding-left: 30px;
        }
        
        .timeline-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 5px;
          width: 12px;
          height: 12px;
          background: var(--primary-color);
          border-radius: 50%;
        }
        
        .timeline-item::after {
          content: '';
          position: absolute;
          left: 5px;
          top: 17px;
          width: 2px;
          height: calc(100% + 10px);
          background: #e2e8f0;
        }
        
        .timeline-item:last-child::after {
          display: none;
        }
        
        .timeline-date {
          min-width: 100px;
          font-weight: 600;
          color: var(--primary-color);
        }
        
        .timeline-content h5 {
          font-size: 1.1rem;
          color: var(--dark-color);
          margin-bottom: 5px;
        }
        
        .timeline-content p {
          color: var(--text-color);
          font-size: 0.9rem;
        }
        
        @media (max-width: 992px) {
          .about-content {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 576px) {
          .info-grid {
            grid-template-columns: 1fr;
          }
          
          .timeline-item {
            flex-direction: column;
            padding-left: 20px;
          }
          
          .timeline-date {
            margin-bottom: 10px;
          }
        }
      `}</style>
    </section>
  );
};

export default About;