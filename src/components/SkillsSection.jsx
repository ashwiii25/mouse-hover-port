import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, PenTool, Layout, Database, Cpu, Globe } from 'lucide-react';
import './SkillsSection.css';

const SkillsSection = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const skills = [
    { id: 1, name: "ReactJS", icon: <Globe size={32} />, type: "Legendary Item", desc: "Allows the user to build interactive UIs at lightning speed." },
    { id: 2, name: "CSS Mastery", icon: <Layout size={32} />, type: "Rare Ability", desc: "Grants the power to style anything without breaking the layout." },
    { id: 3, name: "Node.js", icon: <Terminal size={32} />, type: "Epic Tool", desc: "Summons backend APIs from the void." },
    { id: 4, name: "Figma", icon: <PenTool size={32} />, type: "Creative Weapon", desc: "Design pixel-perfect interfaces before coding." },
    { id: 5, name: "SQL", icon: <Database size={32} />, type: "Ancient Scroll", desc: "Query databases to extract hidden knowledge." },
    { id: 6, name: "WebGL", icon: <Cpu size={32} />, type: "Mythic Skill", desc: "Render 3D graphics directly in the browser." },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-header">
        <h2 className="comic-heading text-white">SKILL INVENTORY</h2>
      </div>

      <div className="inventory-layout">
        <div className="inventory-grid">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.id}
              className={`inventory-slot ${activeSkill === skill ? 'active' : ''}`}
              onMouseEnter={() => setActiveSkill(skill)}
              onMouseLeave={() => setActiveSkill(null)}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: index * 0.1 }}
            >
              <div className="slot-inner">
                {skill.icon}
              </div>
            </motion.div>
          ))}
          {/* Empty slots for aesthetic */}
          {[1,2,3,4,5,6].map(i => (
             <div key={`empty-${i}`} className="inventory-slot empty"></div>
          ))}
        </div>

        <div className="inventory-details">
          {activeSkill ? (
            <div className="item-tooltip">
              <h3 className="item-name">{activeSkill.name}</h3>
              <p className="item-type pixel-text">{activeSkill.type}</p>
              <div className="divider"></div>
              <p className="item-desc">{activeSkill.desc}</p>
              <div className="equip-btn pixel-text">EQUIPPED</div>
            </div>
          ) : (
            <div className="item-tooltip empty-state">
              <p className="pixel-text">HOVER OVER AN ITEM TO VIEW STATS</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
