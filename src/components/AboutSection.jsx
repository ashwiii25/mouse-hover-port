import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AboutSection.css';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const panelVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 50 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  const xpBars = [
    { label: "Coding", xp: 95, color: "var(--electric-blue)" },
    { label: "Creativity", xp: 92, color: "var(--comic-yellow)" },
    { label: "UI Design", xp: 90, color: "var(--pixel-green)" }
  ];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="section-header">
        <h2 className="comic-heading">ORIGIN STORY</h2>
        <div className="halftone-dots"></div>
      </div>

      <motion.div 
        className="comic-grid"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Panel 1: Character Card */}
        <motion.div className="comic-panel panel-1" variants={panelVariants}>
          <div className="panel-content">
            <h3 className="panel-title">CHARACTER SELECT</h3>
            <div className="avatar-placeholder">
              <div className="pixel-avatar">👾</div>
            </div>
            <div className="char-info">
              <p><strong>NAME:</strong> ASHWIN</p>
              <p><strong>CLASS:</strong> CREATIVE DEVELOPER</p>
              <p><strong>LEVEL:</strong> 42</p>
            </div>
          </div>
        </motion.div>

        {/* Panel 2: XP Stats */}
        <motion.div className="comic-panel panel-2" variants={panelVariants}>
          <div className="panel-content">
            <h3 className="panel-title">ATTRIBUTES</h3>
            <div className="xp-container">
              {xpBars.map((stat, i) => (
                <div className="xp-row" key={i}>
                  <div className="xp-label pixel-text">{stat.label}</div>
                  <div className="xp-bar-bg">
                    <motion.div 
                      className="xp-bar-fill"
                      style={{ backgroundColor: stat.color }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${stat.xp}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                    />
                  </div>
                  <div className="xp-value pixel-text">{stat.xp} XP</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Panel 3: Fun Facts / Lore */}
        <motion.div className="comic-panel panel-3" variants={panelVariants}>
          <div className="panel-content">
            <h3 className="panel-title">LORE</h3>
            <ul className="lore-list">
              <li>💥 Mastered the ancient arts of React & CSS.</li>
              <li>🚀 Can deploy a serverless app faster than a speeding bullet.</li>
              <li>☕ Runs entirely on caffeine and dark mode.</li>
            </ul>
            <div className="speech-bubble">
              "With great code comes great responsibility!"
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
