import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useTime } from 'framer-motion';
import './HeroSection.css';

const HeroSection = () => {
  const sectionRef = useRef(null);
  
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  
  // Springs with varying stiffness for fluid trailing droplets
  const spring1X = useSpring(mouseX, { stiffness: 1200, damping: 40 });
  const spring1Y = useSpring(mouseY, { stiffness: 1200, damping: 40 });
  
  const spring2X = useSpring(mouseX, { stiffness: 800, damping: 35 });
  const spring2Y = useSpring(mouseY, { stiffness: 800, damping: 35 });
  
  const spring3X = useSpring(mouseX, { stiffness: 400, damping: 25 });
  const spring3Y = useSpring(mouseY, { stiffness: 400, damping: 25 });

  const spring4X = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const spring4Y = useSpring(mouseY, { stiffness: 200, damping: 20 });

  const spring5X = useSpring(mouseX, { stiffness: 100, damping: 15 });
  const spring5Y = useSpring(mouseY, { stiffness: 100, damping: 15 });

  const spring6X = useSpring(mouseX, { stiffness: 50, damping: 12 });
  const spring6Y = useSpring(mouseY, { stiffness: 50, damping: 12 });

  // Time-based continuous fluid wobbling (breathing effect)
  const time = useTime();
  const wobble1X = useTransform(time, t => Math.sin(t / 600) * 30);
  const wobble1Y = useTransform(time, t => Math.cos(t / 700) * 30);
  
  const wobble2X = useTransform(time, t => Math.sin(t / 500 + 2) * 40);
  const wobble2Y = useTransform(time, t => Math.cos(t / 800 + 1) * 40);

  // Combine springs and wobbles for the core body so it constantly undulates
  const cx1 = useTransform([spring1X, wobble1X], ([x, w]) => x + w);
  const cy1 = useTransform([spring1Y, wobble1Y], ([y, w]) => y + w);
  
  const cx2 = useTransform([spring1X, wobble2X], ([x, w]) => x + w);
  const cy2 = useTransform([spring1Y, wobble2Y], ([y, w]) => y + w);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-500);
    mouseY.set(-500);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={sectionRef}
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <svg className="fluid-svg-defs" width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -10" result="gooey" />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop"/>
          </filter>
          <mask id="fluid-mask">
            <g filter="url(#gooey)">
              {/* Main breathing core */}
              <motion.circle cx={cx1} cy={cy1} r="200" fill="white" />
              <motion.circle cx={cx2} cy={cy2} r="160" fill="white" />
              
              {/* Trailing liquid droplets */}
              <motion.circle cx={spring2X} cy={spring2Y} r="140" fill="white" />
              <motion.circle cx={spring3X} cy={spring3Y} r="110" fill="white" />
              <motion.circle cx={spring4X} cy={spring4Y} r="80" fill="white" />
              <motion.circle cx={spring5X} cy={spring5Y} r="50" fill="white" />
              <motion.circle cx={spring6X} cy={spring6Y} r="25" fill="white" />
            </g>
          </mask>
        </defs>
      </svg>

      {/* Layer 2: Black and White (Base) */}
      <div className="hero-bg bw-layer"></div>

      {/* Layer 1: Colorful (Revealed via fluid mask) */}
      <div className="hero-bg color-layer fluid-masked"></div>

      {/* Glow effect on top of mask */}
      <motion.div 
        className="reveal-glow" 
        style={{ x: spring1X, y: spring1Y, translateX: "-50%", translateY: "-50%" }} 
      />

      {/* Halftone Pattern Overlay */}
      <div className="halftone-overlay"></div>

      {/* Content Overlay */}
      <div className="hero-content">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-title"
        >
          LEVELING UP DIGITAL EXPERIENCES
        </motion.h1>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-subtitle pixel-text"
        >
          Building Digital Experiences One Pixel at a Time
        </motion.p>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero-cta"
        >
          <button className="pixel-btn primary" onClick={() => scrollTo('projects')}>VIEW PROJECTS</button>
          <button className="pixel-btn secondary" onClick={() => scrollTo('contact')}>CONTACT ME</button>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="scroll-indicator"
      >
        ▼
      </motion.div>
    </section>
  );
};

export default HeroSection;
