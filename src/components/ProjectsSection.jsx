import React from 'react';
import { motion } from 'framer-motion';
import './ProjectsSection.css';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      name: "CYBER-DASH",
      tech: "React, Three.js",
      description: "A neon-infused webgl racing game built entirely in the browser.",
      image: "linear-gradient(45deg, #0D0D0D, #00D4FF)"
    },
    {
      id: 2,
      name: "PIXEL-CMS",
      tech: "Next.js, Node",
      description: "A retro-themed content management system for indie developers.",
      image: "linear-gradient(45deg, #FF4D4D, #FFD600)"
    },
    {
      id: 3,
      name: "COMIC-CONNECT",
      tech: "Vue, Firebase",
      description: "A social platform for comic book artists to share their panels.",
      image: "linear-gradient(45deg, #00FF99, #0D0D0D)"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="comic-heading">INVENTORY: PROJECTS</h2>
      </div>

      <div className="card-grid">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            className="game-card-container"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="game-card">
              <div className="card-front">
                <div className="card-image" style={{ background: project.image }}>
                  <div className="pixel-overlay"></div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{project.name}</h3>
                  <div className="tech-stack pixel-text">{project.tech}</div>
                </div>
              </div>
              
              <div className="card-back">
                <h3 className="card-title">{project.name}</h3>
                <p className="card-desc">{project.description}</p>
                <button className="pixel-btn primary card-btn">PLAY NOW</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
