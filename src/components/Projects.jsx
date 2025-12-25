import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiGithub, FiExternalLink, FiEye } from 'react-icons/fi';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'react', 'javascript', 'fullstack', 'uiux'];

  return (
    <section id="projects" className="projects section fade-in">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder"></div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <FiGithub />
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <FiExternalLink />
                    </a>
                    <button className="view-details">
                      <FiEye /> View Details
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        }
        
        .project-filters {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        
        .filter-btn {
          padding: 10px 25px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 30px;
          font-weight: 600;
          color: var(--text-color);
          cursor: pointer;
          transition: var(--transition);
        }
        
        .filter-btn:hover,
        .filter-btn.active {
          background: var(--gradient);
          color: white;
          border-color: transparent;
          transform: translateY(-3px);
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }
        
        .project-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: var(--transition);
        }
        
        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        
        .project-image {
          position: relative;
          height: 250px;
          overflow: hidden;
        }
        
        .image-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, #667eea, #764ba2);
        }
        
        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        
        .project-card:hover .project-overlay {
          opacity: 1;
        }
        
        .project-links {
          display: flex;
          gap: 20px;
          align-items: center;
        }
        
        .project-links a {
          width: 50px;
          height: 50px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-color);
          font-size: 1.5rem;
          transition: var(--transition);
        }
        
        .project-links a:hover {
          background: var(--primary-color);
          color: white;
          transform: scale(1.1);
        }
        
        .view-details {
          background: var(--gradient);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 25px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: var(--transition);
        }
        
        .view-details:hover {
          transform: scale(1.05);
        }
        
        .project-content {
          padding: 25px;
        }
        
        .project-title {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: var(--dark-color);
        }
        
        .project-description {
          color: var(--text-color);
          margin-bottom: 15px;
          line-height: 1.6;
        }
        
        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        
        .tech-tag {
          background: #e0f2fe;
          color: var(--primary-color);
          padding: 5px 12px;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          
          .project-filters {
            gap: 10px;
          }
          
          .filter-btn {
            padding: 8px 20px;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;