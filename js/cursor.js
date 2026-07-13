/* ============================================================
   CUSTOM LUXURY CURSOR — Riya Designer Boutique
   ============================================================ */

class LuxuryCursor {
  constructor() {
    this.dot = document.getElementById('cursor-dot');
    this.ring = document.getElementById('cursor-ring');
    this.mouse = { x: -100, y: -100 };
    this.ringPos = { x: -100, y: -100 };
    this.visible = false;
    this.init();
  }

  init() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      if (!this.visible) {
        this.visible = true;
        this.dot.style.opacity = '1';
        this.ring.style.opacity = '1';
      }
    });

    document.addEventListener('mouseleave', () => {
      this.dot.style.opacity = '0';
      this.ring.style.opacity = '0';
    });

    // Hover interactions
    const hoverEls = document.querySelectorAll(
      'a, button, .hover-card, .category-card, .blouse-cat-card, .dream-btn, .option-item, .filter-tab, .bridal-item, .gallery-item, .insta-item, .testimonial-card, .glass-card'
    );
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => this.ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => this.ring.classList.remove('hover'));
    });

    this.animate();
  }

  animate() {
    // Dot follows instantly
    if (this.dot) {
      this.dot.style.left = this.mouse.x + 'px';
      this.dot.style.top = this.mouse.y + 'px';
    }

    // Ring follows with lag
    this.ringPos.x += (this.mouse.x - this.ringPos.x) * 0.12;
    this.ringPos.y += (this.mouse.y - this.ringPos.y) * 0.12;

    if (this.ring) {
      this.ring.style.left = this.ringPos.x + 'px';
      this.ring.style.top = this.ringPos.y + 'px';
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ── Mouse Spotlight Effect ──
class MouseSpotlight {
  constructor() {
    this.overlay = document.getElementById('mouse-spotlight');
    if (!this.overlay) return;
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      this.overlay.style.background =
        `radial-gradient(700px circle at ${e.clientX}px ${e.clientY}px, rgba(212,175,55,0.07) 0%, transparent 80%)`;
    });
  }
}

// ── Button Sparkle Effect ──
class ButtonSparkle {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
      btn.addEventListener('mouseenter', (e) => {
        this.createSparkles(e, btn);
      });
    });
  }

  createSparkles(e, btn) {
    const rect = btn.getBoundingClientRect();
    for (let i = 0; i < 6; i++) {
      const sparkle = document.createElement('span');
      sparkle.classList.add('sparkle');
      const angle = (i / 6) * Math.PI * 2;
      const dist = 30 + Math.random() * 30;
      sparkle.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      sparkle.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      sparkle.style.left = (e.clientX - rect.left) + 'px';
      sparkle.style.top = (e.clientY - rect.top) + 'px';
      btn.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 700);
    }
  }
}

// ── Scroll Progress ──
class ScrollProgress {
  constructor() {
    this.bar = document.getElementById('scroll-progress');
    if (!this.bar) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      this.bar.style.width = progress + '%';
    });
  }
}

// ── Navbar Scroll State ──
class NavbarScroll {
  constructor() {
    this.nav = document.getElementById('navbar');
    if (!this.nav) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        this.nav.classList.add('scrolled');
      } else {
        this.nav.classList.remove('scrolled');
      }
    });

    // Active link
    this.updateActiveLink();
  }

  updateActiveLink() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === current || (current === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
}

// ── Mobile Nav ──
class MobileNav {
  constructor() {
    this.hamburger = document.getElementById('nav-hamburger');
    this.mobileNav = document.getElementById('mobile-nav');
    this.closeBtn = document.getElementById('mobile-nav-close');
    this.init();
  }

  init() {
    if (!this.hamburger) return;

    this.hamburger.addEventListener('click', () => this.open());
    if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());

    document.querySelectorAll('#mobile-nav a').forEach(link => {
      link.addEventListener('click', () => this.close());
    });
  }

  open() {
    this.mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ── Initialize all UI interactions ──
document.addEventListener('DOMContentLoaded', () => {
  new LuxuryCursor();
  new MouseSpotlight();
  new ButtonSparkle();
  new ScrollProgress();
  new NavbarScroll();
  new MobileNav();

  // Hover cursor re-attach for dynamically added elements
  const observer = new MutationObserver(() => {
    // Re-init cursor hover on new elements if needed
  });
});
