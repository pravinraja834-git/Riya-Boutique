/* ============================================================
   CINEMATIC INTRO — Riya Designer Boutique
   4 Scenes: Particles → Logo → Typewriter → Zoom
   ============================================================ */

class CinematicIntro {
  constructor() {
    this.overlay = document.getElementById('intro-overlay');
    if (!this.overlay) return;

    this.scenes = {
      s1: document.getElementById('scene-1'),
      s2: document.getElementById('scene-2'),
      s3: document.getElementById('scene-3'),
      s4: document.getElementById('scene-4'),
    };

    this.progress = document.getElementById('intro-progress');
    this.skipBtn = document.getElementById('intro-skip');
    this.musicBtn = document.getElementById('music-toggle');
    this.audio = document.getElementById('intro-music');

    this.particleCanvas = document.getElementById('particle-canvas-intro');
    this.logo = document.getElementById('intro-logo');
    this.rays = document.querySelectorAll('.logo-ray');
    this.taglineEl = document.querySelector('.intro-tagline');
    this.introSub = document.querySelector('.intro-sub');
    this.craftedEl = document.querySelector('.intro-crafted');
    this.brandEl = document.querySelector('.intro-brand');

    this.isSkipped = false;
    this.particleAnim = null;
    this.musicPlaying = false;

    this.init();
  }

  init() {
    // Skip button
    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', () => this.skip());
    }

    // Music toggle
    if (this.musicBtn) {
      this.musicBtn.addEventListener('click', () => this.toggleMusic());
    }

    // Init particles
    this.initParticleCanvas();

    // Start the sequence
    this.runSequence();
  }

  // ── Canvas Particles for Intro ──
  initParticleCanvas() {
    if (!this.particleCanvas) return;
    const ctx = this.particleCanvas.getContext('2d');
    this.particleCanvas.width = window.innerWidth;
    this.particleCanvas.height = window.innerHeight;

    const golds = ['#D4AF37', '#F5D675', '#C5970A', '#E8C84A', '#FFD700'];
    const particles = [];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * this.particleCanvas.width,
        y: Math.random() * this.particleCanvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.2 - Math.random() * 0.5,
        size: 0.5 + Math.random() * 3,
        opacity: Math.random() * 0.8 + 0.1,
        color: golds[Math.floor(Math.random() * golds.length)],
        twinkle: Math.random() > 0.4,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, this.particleCanvas.width, this.particleCanvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.03;

        if (p.y < -5) {
          p.y = this.particleCanvas.height + 5;
          p.x = Math.random() * this.particleCanvas.width;
        }
        if (p.x < -5) p.x = this.particleCanvas.width + 5;
        if (p.x > this.particleCanvas.width + 5) p.x = -5;

        const op = p.twinkle
          ? p.opacity * (0.5 + 0.5 * Math.sin(p.phase))
          : p.opacity;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.globalAlpha = op;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      this.particleAnim = requestAnimationFrame(drawFrame);
    };
    drawFrame();
  }

  // ── Scene Transitions ──
  fadeIn(el, duration = 800, delay = 0) {
    return new Promise(resolve => {
      if (!el) { resolve(); return; }
      setTimeout(() => {
        el.style.transition = `opacity ${duration}ms ease`;
        el.style.opacity = '1';
        setTimeout(resolve, duration);
      }, delay);
    });
  }

  fadeOut(el, duration = 600, delay = 0) {
    return new Promise(resolve => {
      if (!el) { resolve(); return; }
      setTimeout(() => {
        el.style.transition = `opacity ${duration}ms ease`;
        el.style.opacity = '0';
        setTimeout(resolve, duration);
      }, delay);
    });
  }

  setProgress(pct) {
    if (this.progress) this.progress.style.width = pct + '%';
  }

  // ── Main Sequence ──
  async runSequence() {
    if (this.isSkipped) return;

    // ── SCENE 1: Dark + Particles ── (0–25%)
    await this.runScene1();
    if (this.isSkipped) return;
    this.setProgress(25);

    // ── SCENE 2: Logo ── (25–60%)
    await this.runScene2();
    if (this.isSkipped) return;
    this.setProgress(60);

    // ── SCENE 3: Typewriter ── (60–85%)
    await this.runScene3();
    if (this.isSkipped) return;
    this.setProgress(85);

    // ── SCENE 4: Zoom Exit ── (85–100%)
    await this.runScene4();
    this.setProgress(100);

    // ── Exit ──
    await this.exitIntro();
  }

  async runScene1() {
    // Fade in particles scene
    await this.fadeIn(this.scenes.s1, 1000, 200);

    // Crafted text
    if (this.craftedEl) {
      await this.fadeIn(this.craftedEl, 800, 300);
    }

    // Hold
    await this.wait(2000);

    await this.fadeOut(this.scenes.s1, 600);
  }

  async runScene2() {
    await this.fadeIn(this.scenes.s2, 800, 0);

    // Logo appears with scale
    if (this.logo) {
      this.logo.style.transition = 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
      this.logo.style.opacity = '1';
      this.logo.style.transform = 'scale(1)';
      this.logo.style.filter = 'drop-shadow(0 0 40px rgba(212,175,55,0.9))';
    }

    // Rays appear sequentially
    if (this.rays.length) {
      this.rays.forEach((ray, i) => {
        setTimeout(() => {
          ray.style.transition = 'opacity 0.4s ease';
          ray.style.opacity = '0.6';
        }, 800 + i * 80);
      });
    }

    // Brand text
    if (this.brandEl) {
      await this.fadeIn(this.brandEl, 800, 1000);
    }

    await this.wait(1800);

    // Fade out rays
    this.rays.forEach(ray => { ray.style.opacity = '0'; });
    await this.fadeOut(this.scenes.s2, 600, 300);
  }

  async runScene3() {
    await this.fadeIn(this.scenes.s3, 600, 0);

    // Typewriter animation
    const fullText = 'Every Stitch';
    const fullText2 = 'tells a Story.';
    await this.typeWriter(fullText, fullText2);

    // Sub text
    if (this.introSub) {
      await this.fadeIn(this.introSub, 600, 0);
    }

    await this.wait(1400);
    await this.fadeOut(this.scenes.s3, 700);
  }

  async typeWriter(line1, line2) {
    if (!this.taglineEl) return;
    this.taglineEl.innerHTML = '';

    const fullLine = line1 + ' ' + line2;
    let current = '';

    for (let i = 0; i < fullLine.length; i++) {
      if (this.isSkipped) return;
      current += fullLine[i];

      if (i < line1.length) {
        this.taglineEl.innerHTML = current + '<span class="cursor-blink"></span>';
      } else {
        const p1 = line1;
        const p2 = current.slice(line1.length + 1);
        this.taglineEl.innerHTML =
          `<span class="intro-tagline-gold">${p1}</span> ${p2}<span class="cursor-blink"></span>`;
      }

      await this.wait(i === line1.length ? 200 : 70);
    }

    // Remove cursor blink after done
    setTimeout(() => {
      const cursor = this.taglineEl.querySelector('.cursor-blink');
      if (cursor) cursor.style.opacity = '0';
    }, 500);
  }

  async runScene4() {
    const s4 = this.scenes.s4;
    if (!s4) return;

    await this.fadeIn(s4, 800, 0);

    // Zoom effect
    const img = s4.querySelector('img');
    if (img) {
      img.style.transition = 'transform 1.2s cubic-bezier(0.55, 0, 1, 0.45)';
      img.style.transform = 'scale(1)';
    }

    await this.wait(1000);
    await this.fadeOut(s4, 500);
  }

  async exitIntro() {
    // Big overlay fade
    this.overlay.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    this.overlay.style.opacity = '0';
    this.overlay.style.transform = 'scale(1.05)';

    await this.wait(850);
    this.overlay.classList.add('hidden');

    // Reveal main content
    document.body.classList.remove('intro-active');
    document.body.style.overflow = '';

    // Stop particle animation
    if (this.particleAnim) cancelAnimationFrame(this.particleAnim);

    // Trigger GSAP entrance animations
    if (window.gsap) {
      this.runEntranceAnimations();
    }

    // Fade out music slowly
    if (this.audio && !this.audio.paused) {
      this.fadeAudio(2000);
    }
  }

  runEntranceAnimations() {
    const gsap = window.gsap;

    // Hero title lines stagger in
    gsap.fromTo('.hero-title .line',
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.2 }
    );

    gsap.fromTo('.hero-badge',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    );

    gsap.fromTo('.hero-desc',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.7 }
    );

    gsap.fromTo('.hero-buttons',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.9 }
    );
  }

  skip() {
    this.isSkipped = true;
    if (this.particleAnim) cancelAnimationFrame(this.particleAnim);
    this.exitIntro();
  }

  toggleMusic() {
    if (!this.audio) return;

    if (this.audio.paused) {
      this.audio.volume = 0;
      this.audio.play().catch(() => {});
      this.fadeAudioIn(2000);
      this.musicPlaying = true;
      this.musicBtn.classList.remove('muted');
    } else {
      this.fadeAudio(500);
      this.musicPlaying = false;
      this.musicBtn.classList.add('muted');
    }
  }

  fadeAudio(duration = 1000) {
    if (!this.audio) return;
    const step = this.audio.volume / (duration / 50);
    const timer = setInterval(() => {
      this.audio.volume = Math.max(0, this.audio.volume - step);
      if (this.audio.volume <= 0) {
        clearInterval(timer);
        this.audio.pause();
      }
    }, 50);
  }

  fadeAudioIn(duration = 2000) {
    if (!this.audio) return;
    this.audio.volume = 0;
    const target = 0.4;
    const step = target / (duration / 50);
    const timer = setInterval(() => {
      this.audio.volume = Math.min(target, this.audio.volume + step);
      if (this.audio.volume >= target) clearInterval(timer);
    }, 50);
  }

  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('intro-active');
  document.body.style.overflow = 'hidden';
  window.introInstance = new CinematicIntro();
});
