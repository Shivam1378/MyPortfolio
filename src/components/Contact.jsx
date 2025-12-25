import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact section fade-in">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3 className="contact-subtitle">Let's Connect</h3>
            <p className="contact-description">
              I'm always open to discussing new opportunities, creative projects, or just having a chat about technology.
            </p>
            
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon">
                  <FiMail />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>{portfolioData.email}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FiPhone />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>{portfolioData.phone}</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FiMapPin />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>{portfolioData.location}</p>
                </div>
              </div>
            </div>
            
            <div className="contact-social">
              <h4>Follow Me</h4>
              <div className="social-links">
                {Object.entries(portfolioData.socialLinks).map(([platform, url]) => (
                  <a 
                    key={platform} 
                    href={url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="social-link"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn submit-btn">
                <FiSend /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: start;
        }
        
        .contact-subtitle {
          font-size: 1.8rem;
          margin-bottom: 20px;
          color: var(--dark-color);
        }
        
        .contact-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-color);
          margin-bottom: 30px;
        }
        
        .contact-items {
          display: flex;
          flex-direction: column;
          gap: 25px;
          margin-bottom: 40px;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .contact-icon {
          width: 50px;
          height: 50px;
          background: var(--gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.2rem;
        }
        
        .contact-item h4 {
          font-size: 1rem;
          color: var(--text-color);
          margin-bottom: 5px;
        }
        
        .contact-item p {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--dark-color);
        }
        
        .contact-social h4 {
          font-size: 1.2rem;
          margin-bottom: 15px;
          color: var(--dark-color);
        }
        
        .social-links {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        
        .social-link {
          padding: 8px 20px;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 25px;
          color: var(--text-color);
          text-decoration: none;
          font-weight: 600;
          transition: var(--transition);
          text-transform: capitalize;
        }
        
        .social-link:hover {
          background: var(--gradient);
          color: white;
          border-color: transparent;
          transform: translateY(-3px);
        }
        
        .contact-form-container {
          background: white;
          padding: 40px;
          border-radius: 15px;
          box-shadow: var(--shadow);
        }
        
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 15px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          transition: var(--transition);
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        
        .submit-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 1.1rem;
          padding: 15px;
        }
        
        @media (max-width: 992px) {
          .contact-content {
            grid-template-columns: 1fr;
          }
          
          .contact-form-container {
            padding: 30px;
          }
        }
        
        @media (max-width: 576px) {
          .contact-form-container {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;