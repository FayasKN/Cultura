/**
 * ============================================================
 *  background.js — Animated Background Effects
 * ============================================================
 *
 *  Adds three visual layers to the page background:
 *    1. Animated gradient movement (CSS-driven)
 *    2. Floating soft particles (canvas)
 *    3. Cursor-based light glow following the mouse
 *
 * ============================================================
 */

(function () {
  'use strict';

  // ── 1. Animated Gradient (handled via CSS keyframe on body) ──
  //    We add the class that triggers the gradient animation.
  document.body.classList.add('bg-animated');

  // ── 2. Floating Particles (Canvas Layer) ──────────────────────
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  `;
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrameId;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.4 + 0.1;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.02 + 0.005;

      // Color: mix of teal and gold particles
      const isTeal = Math.random() > 0.3;
      this.color = isTeal
        ? `rgba(20, 184, 166, ${this.opacity})`
        : `rgba(251, 191, 36, ${this.opacity * 0.6})`;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += this.pulseSpeed;

      // Slight parallax: particles near mouse drift gently
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 250) {
        this.x -= dx * 0.0003;
        this.y -= dy * 0.0003;
      }

      // Wrap around edges
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }

    draw() {
      const pulseFactor = Math.sin(this.pulse) * 0.5 + 0.5;
      const currentSize = this.size + pulseFactor * 0.8;

      ctx.beginPath();
      ctx.arc(this.x, this.y, currentSize, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();

      // Soft glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, currentSize * 3, 0, Math.PI * 2);
      const gradient = ctx.createRadialGradient(
        this.x, this.y, currentSize * 0.5,
        this.x, this.y, currentSize * 3
      );
      gradient.addColorStop(0, this.color);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 80);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animFrameId = requestAnimationFrame(animateParticles);
  }

  // ── 3. Cursor Light Glow ──────────────────────────────────────
  const cursorGlow = document.createElement('div');
  cursorGlow.id = 'cursor-glow';
  cursorGlow.style.cssText = `
    position: fixed;
    width: 350px;
    height: 350px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(20, 184, 166, 0.08) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.prepend(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
  });

  // ── Init ──────────────────────────────────────────────────────
  resizeCanvas();
  initParticles();
  animateParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(animFrameId);
  });
})();
