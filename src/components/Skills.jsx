import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiCode, FiDatabase, FiLayers, FiCpu } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      icon: <FiCode />,
      title: "Frontend",
      skills: ["React", "JavaScript", "HTML/CSS", "BootStrap"]
    },
    {
      icon: <FiDatabase />,
      title: "Backend",
      skills: ["JAVA", "SpringBoot", "MYSQL", "JPA", "REST APIs"]
    },
    {
      icon: <FiCpu />,
      title: "Tools & Others",
      skills: ["Git", "Eclipse", "Intellij", "PostMan", "Swagger"]
    }
  ];

  return (
    <section id="skills" className="skills section fade-in">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-categories">
          {skillCategories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <div className="category-skills">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="skill-bars">
          {portfolioData.skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-info">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                  data-percentage={skill.level}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills-categories {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        
        .category-card {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: var(--shadow);
          transition: var(--transition);
          text-align: center;
        }
        
        .category-card:hover {
          transform: translateY(-10px);
        }
        
        .category-icon {
          font-size: 2.5rem;
          color: var(--primary-color);
          margin-bottom: 20px;
        }
        
        .category-title {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: var(--dark-color);
        }
        
        .category-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }
        
        .skill-tag {
          background: #e0f2fe;
          color: var(--primary-color);
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .skill-bars {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: var(--shadow);
        }
        
        .skill-item {
          margin-bottom: 25px;
        }
        
        .skill-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        
        .skill-name {
          font-weight: 600;
          color: var(--dark-color);
        }
        
        .skill-percentage {
          color: var(--primary-color);
          font-weight: 600;
        }
        
        .skill-bar {
          height: 10px;
          background: #e2e8f0;
          border-radius: 5px;
          overflow: hidden;
          position: relative;
        }
        
        .skill-progress {
          height: 100%;
          background: var(--gradient);
          border-radius: 5px;
          position: relative;
          animation: fillBar 1.5s ease-out forwards;
        }
        
        .skill-progress::after {
          content: attr(data-percentage) '%';
          position: absolute;
          right: 10px;
          top: -25px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--primary-color);
        }
        
        @keyframes fillBar {
          from { width: 0; }
          to { width: attr(data-percentage); }
        }
        
        @media (max-width: 768px) {
          .skills-categories {
            grid-template-columns: 1fr;
          }
          
          .skill-bars {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;