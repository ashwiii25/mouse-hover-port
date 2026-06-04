import React, { useRef, useEffect } from 'react';
import './PixelParticles.css';

const PixelParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const COLORS = ['#FFD600', '#00D4FF', '#00FF99', '#FF4D4D', '#FFFFFF'];
    const particles = [];
    const PARTICLE_COUNT = 60;

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 2; // pixel size (2-6px)
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = -Math.random() * 0.8 - 0.2; // drift upward
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.alpha = Math.random() * 0.7 + 0.3;
        this.life = 1;
        this.decay = Math.random() * 0.003 + 0.001;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.alpha = this.life * 0.9;
        if (this.life <= 0) this.reset();
      }
      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        // Draw as crisp square (pixel art feel)
        ctx.fillRect(
          Math.floor(this.x),
          Math.floor(this.y),
          this.size,
          this.size
        );
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = new Particle();
      p.life = Math.random(); // stagger initial lifetimes
      particles.push(p);
    }

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pixel-particles-canvas" />;
};

export default PixelParticles;
