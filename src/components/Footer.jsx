import React from 'react';
import './Footer.css';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="hud-footer">
      <div className="hud-container">
        <div className="hud-section status">
          <span className="pixel-text status-label">SYSTEM STATUS:</span>
          <span className="pixel-text status-value">ONLINE</span>
        </div>
        
        <div className="hud-section social">
          <a href="#" className="hud-icon"><Github size={24} /></a>
          <a href="#" className="hud-icon"><Twitter size={24} /></a>
          <a href="#" className="hud-icon"><Linkedin size={24} /></a>
          <a href="#" className="hud-icon"><Mail size={24} /></a>
        </div>
        
        <div className="hud-section copyright">
          <span className="pixel-text">© {new Date().getFullYear()} ASHWIN. ALL RIGHTS RESERVED.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
