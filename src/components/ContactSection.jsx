import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [typingText, setTypingText] = useState("");
  
  const fullText = "INITIALIZING SECURE CONNECTION...\nAWAITING USER INPUT...";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setTypingText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typingInterval);
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="terminal-container">
        <div className="terminal-header">
          <div className="terminal-title pixel-text">TERMINAL v2.0</div>
          <div className="terminal-controls">
            <div className="control red"></div>
            <div className="control yellow"></div>
            <div className="control green"></div>
          </div>
        </div>
        
        <div className="terminal-body">
          <div className="terminal-output pixel-text">
            {typingText}<span className="cursor">_</span>
          </div>

          {!isSubmitted ? (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="pixel-text">&gt; NAME:</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  className="pixel-input"
                />
              </div>
              <div className="input-group">
                <label className="pixel-text">&gt; EMAIL:</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  className="pixel-input"
                />
              </div>
              <div className="input-group">
                <label className="pixel-text">&gt; MESSAGE:</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  className="pixel-input textarea"
                  rows="4"
                ></textarea>
              </div>
              
              <button type="submit" className="pixel-btn primary terminal-btn">
                [ SEND TRANSMISSION ]
              </button>
            </form>
          ) : (
            <motion.div 
              className="success-bubble"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              Message Sent Successfully!
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
