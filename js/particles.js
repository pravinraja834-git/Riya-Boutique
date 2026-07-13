/* ============================================================
   GOLDEN PARTICLES SYSTEM — Riya Designer Boutique
   ============================================================ */

class GoldenParticles {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.options = {
      count: options.count || 80,
      color: options.color || '#D4AF37',
      minSize: options.minSize || 1,
      maxSize: options.maxSize || 4,
      speed: options.speed || 0.4,
      glow: options.glow !== undefined ? options.glow : true,
      shapes: options.shapes || ['circle', 'star', 'diamond'],
      ...options
    };

    this.particles = [];
    this.floatingElements = [];
    this.animFrame = null;
    this.mouse = { x: 0, y: 0 };

    this.resize();
    this.createParticles();
    this.createFloatingElements();
    this.animate();

    window.addEventListener('resize', () => this.resize());
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.options.count; i++) {
      this.particles.push(this.newParticle());
    }
  }

  newParticle(x, y) {
    const size = this.options.minSize + Math.random() * (this.options.maxSize - this.options.minSize);
    const shapes = this.options.shapes;
    return {
      x: x !== undefined ? x : Math.random() * this.canvas.width,
      y: y !== undefined ? y : Math.random() * this.canvas.height,
      vx: (Math.random() - 0.5) * this.options.speed,
      vy: (Math.random() - 0.5) * this.options.speed * 0.5 - 0.3,
      size,
      opacity: Math.random() * 0.7 + 0.2,
      opacityDir: (Math.random() - 0.5) * 0.008,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      color: this.getGoldVariant(),
      twinkle: Math.random() > 0.5,
      twinkleSpeed: 0.02 + Math.random() * 0.03,
      twinklePhase: Math.random() * Math.PI * 2,
      life: 1,
    };
  }

  getGoldVariant() {
    const golds = ['#D4AF37', '#F5D675', '#C5970A', '#E8C84A', '#FFD700', '#B8960C'];
    return golds[Math.floor(Math.random() * golds.length)];
  }

  createFloatingElements() {
    this.floatingElements = [];
    const types = ['🌸', '✨', '⟡', '◆', '❋'];
    for (let i = 0; i < 12; i++) {
      this.floatingElements.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        type: types[Math.floor(Math.random() * types.length)],
        size: 12 + Math.random() * 14,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.15 - Math.random() * 0.2,
        opacity: Math.random() * 0.4 + 0.1,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.01,
      });
    }
  }

  drawStar(ctx, cx, cy, r, n = 5) {
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const angle = (i * Math.PI) / n - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const x = cx + Math.cos(angle) * rad;
      const y = cy + Math.sin(angle) * rad;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawDiamond(ctx, cx, cy, r) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.6, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 0.6, cy);
    ctx.closePath();
    ctx.fill();
  }

  drawParticle(p) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    const twinkleOpacity = p.twinkle
      ? p.opacity * (0.6 + 0.4 * Math.sin(p.twinklePhase))
      : p.opacity;

    ctx.globalAlpha = twinkleOpacity;
    ctx.fillStyle = p.color;

    if (this.options.glow) {
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
    }

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'star') {
      this.drawStar(ctx, 0, 0, p.size * 1.2, 4);
    } else if (p.shape === 'diamond') {
      this.drawDiamond(ctx, 0, 0, p.size * 1.3);
    }

    ctx.restore();
  }

  animate() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Particles
    this.particles.forEach((p, i) => {
      // Mouse attraction (very subtle)
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.vx += dx * 0.00002;
        p.vy += dy * 0.00002;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.opacity += p.opacityDir;
      p.twinklePhase += p.twinkleSpeed;

      // Opacity bounds
      if (p.opacity <= 0.1 || p.opacity >= 0.9) p.opacityDir *= -1;

      // Wrap around
      if (p.y < -10) {
        Object.assign(p, this.newParticle(p.x, this.canvas.height + 10));
      }
      if (p.x < -10) p.x = this.canvas.width + 10;
      if (p.x > this.canvas.width + 10) p.x = -10;

      this.drawParticle(p);
    });

    // Floating Elements
    this.floatingElements.forEach(el => {
      el.x += el.vx;
      el.y += el.vy;
      el.rotation += el.rotSpeed;

      if (el.y < -30) {
        el.y = this.canvas.height + 30;
        el.x = Math.random() * this.canvas.width;
      }
      if (el.x < -30) el.x = this.canvas.width + 30;
      if (el.x > this.canvas.width + 30) el.x = -30;

      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.rotate(el.rotation);
      ctx.globalAlpha = el.opacity;
      ctx.font = `${el.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(el.type, 0, 0);
      ctx.restore();
    });

    this.animFrame = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
  }
}

/* ── Hero Floating Element Animations ── */
class HeroFloatingElements {
  constructor() {
    this.container = document.querySelector('.hero-floating-elements');
    if (!this.container) return;
    this.createElements();
  }

  createElements() {
    const elements = [
      { emoji: '🌸', top: '15%', left: '10%', dur: '3.2s', delay: '0s', drift: '-25px', rot: '-8deg', rot2: '8deg' },
      { emoji: '✨', top: '25%', right: '15%', dur: '4s', delay: '0.5s', drift: '-18px', rot: '5deg', rot2: '-5deg' },
      { emoji: '🪡', top: '60%', left: '5%', dur: '5s', delay: '1s', drift: '-22px', rot: '-12deg', rot2: '12deg' },
      { emoji: '💎', top: '75%', right: '8%', dur: '3.8s', delay: '0.3s', drift: '-15px', rot: '0deg', rot2: '15deg' },
      { emoji: '🌺', top: '40%', left: '88%', dur: '4.5s', delay: '0.8s', drift: '-20px', rot: '-6deg', rot2: '6deg' },
      { emoji: '⭐', top: '80%', left: '20%', dur: '3.5s', delay: '1.5s', drift: '-28px', rot: '10deg', rot2: '-10deg' },
      { emoji: '🌙', top: '10%', left: '75%', dur: '4.2s', delay: '0.2s', drift: '-16px', rot: '-4deg', rot2: '4deg' },
      { emoji: '💐', top: '55%', right: '3%', dur: '5.5s', delay: '2s', drift: '-24px', rot: '8deg', rot2: '-8deg' },
    ];

    elements.forEach(el => {
      const div = document.createElement('div');
      div.className = 'float-el';
      div.textContent = el.emoji;
      div.style.cssText = `
        position: absolute;
        font-size: ${14 + Math.random() * 12}px;
        top: ${el.top || 'auto'};
        bottom: ${el.bottom || 'auto'};
        left: ${el.left || 'auto'};
        right: ${el.right || 'auto'};
        --dur: ${el.dur};
        --delay: ${el.delay};
        --drift: ${el.drift};
        --rot-start: ${el.rot};
        --rot-end: ${el.rot2};
        opacity: 0.65;
        filter: drop-shadow(0 0 6px rgba(212,175,55,0.5));
        pointer-events: none;
        user-select: none;
      `;
      this.container.appendChild(div);
    });
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Main background floating particles
  if (document.getElementById('floating-canvas')) {
    window.bgParticles = new GoldenParticles('floating-canvas', {
      count: 60,
      minSize: 0.8,
      maxSize: 3,
      speed: 0.3,
      shapes: ['circle', 'star'],
    });
  }

  new HeroFloatingElements();
});
