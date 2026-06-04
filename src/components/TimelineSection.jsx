import React from 'react';
import { motion } from 'framer-motion';
import './TimelineSection.css';

const TimelineSection = () => {
  const milestones = [
    {
      year: "2018",
      title: "THE AWAKENING",
      desc: "Discovered the ancient scrolls of HTML & CSS. Wrote first line of code.",
      action: "console.log('Hello World');",
      align: "left"
    },
    {
      year: "2020",
      title: "FRAMEWORK WARS",
      desc: "Joined the React rebellion. Mastered components and state management.",
      action: "npm install react",
      align: "right"
    },
    {
      year: "2023",
      title: "FULL STACK ASCENSION",
      desc: "Conquered the backend realms with Node.js and Databases.",
      action: "await db.connect();",
      align: "left"
    },
    {
      year: "PRESENT",
      title: "THE CREATIVE FRONTIER",
      desc: "Building immersive digital experiences and pushing the web to its limits.",
      action: "deploy --prod",
      align: "right"
    }
  ];

  return (
    <section id="timeline" className="timeline-section">
      <div className="section-header">
        <h2 className="comic-heading">ORIGIN TIMELINE</h2>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>
        
        {milestones.map((item, index) => (
          <motion.div 
            key={index}
            className={`timeline-item ${item.align}`}
            initial={{ opacity: 0, x: item.align === 'left' ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 50, delay: 0.2 }}
          >
            <div className="timeline-content comic-panel">
              <div className="timeline-year pixel-text">{item.year}</div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.desc}</p>
              
              <div className="action-bubble">
                <span className="pixel-text">{item.action}</span>
              </div>
            </div>
            
            {/* Motion Lines Effect */}
            <div className="motion-lines"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
