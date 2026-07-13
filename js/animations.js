/* ============================================================
   GSAP SCROLL ANIMATIONS — Riya Designer Boutique
   ============================================================ */

class ScrollAnimations {
  constructor() {
    this.gsap = window.gsap;
    this.ScrollTrigger = window.ScrollTrigger;
    if (!this.gsap || !this.ScrollTrigger) {
      // Fallback: use IntersectionObserver
      this.useFallback();
      return;
    }
    this.gsap.registerPlugin(this.ScrollTrigger);
    this.init();
  }

  init() {
    this.animateHero();
    this.animateSections();
    this.animateCards();
    this.animateStats();
    this.animateImages();
    this.animateText();
    this.animateBackground();
    this.animateCategoryCards();
    this.animateTimeline();
  }

  animateHero() {
    const gsap = this.gsap;

    // Parallax on hero background
    gsap.to('#hero', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
      backgroundPositionY: '30%',
    });

    // Hero 3D canvas subtle scale
    gsap.to('#hero-canvas', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
      scale: 0.95,
      opacity: 0.6,
    });
  }

  animateSections() {
    const gsap = this.gsap;

    // Section titles
    document.querySelectorAll('.section-badge').forEach(el => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    document.querySelectorAll('.section-title').forEach(el => {
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    document.querySelectorAll('.section-subtitle').forEach(el => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });
  }

  animateCards() {
    const gsap = this.gsap;

    // Category cards stagger
    const catCards = document.querySelectorAll('.category-card');
    if (catCards.length) {
      gsap.fromTo(catCards,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '#categories',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // Glass cards
    document.querySelectorAll('.glass-card').forEach((card, i) => {
      gsap.fromTo(card,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: i * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // Testimonial cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length) {
      gsap.fromTo(testimonialCards,
        { y: 60, opacity: 0, rotateX: 10 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#testimonials',
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // Blouse / bridal cards
    document.querySelectorAll('.blouse-cat-card, .bridal-item').forEach((card, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        }
      );
    });
  }

  animateStats() {
    const gsap = this.gsap;

    document.querySelectorAll('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target || el.textContent) || 0;
      const suffix = el.dataset.suffix || el.textContent.replace(/[0-9]/g, '') || '';

      gsap.fromTo({ val: 0 },
        { val: 0 },
        {
          val: target,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + suffix;
          }
        }
      );
    });
  }

  animateImages() {
    const gsap = this.gsap;

    // Clip-path reveal
    document.querySelectorAll('.img-reveal').forEach(el => {
      gsap.fromTo(el,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // Designer image frame
    const designerFrame = document.querySelector('.designer-img-frame');
    if (designerFrame) {
      gsap.fromTo(designerFrame,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: designerFrame,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      );
    }
  }

  animateText() {
    const gsap = this.gsap;

    // Reveal left / right
    document.querySelectorAll('.reveal-left').forEach(el => {
      gsap.fromTo(el,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    document.querySelectorAll('.reveal-right').forEach(el => {
      gsap.fromTo(el,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // Generic reveal
    document.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    });
  }

  animateBackground() {
    const gsap = this.gsap;

    // Horizontal scroll ticking marquee effect for featured section
    const featured = document.querySelector('.featured-swiper');
    if (featured) {
      gsap.fromTo(featured,
        { x: 30, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#featured',
            start: 'top 90%',
          }
        }
      );
    }
  }

  animateCategoryCards() {
    const gsap = this.gsap;

    // Section dividers expand
    document.querySelectorAll('.section-divider').forEach(el => {
      gsap.fromTo(el,
        { width: 0, opacity: 0 },
        {
          width: '60px',
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
          }
        }
      );
    });
  }

  animateTimeline() {
    const gsap = this.gsap;

    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length) {
      gsap.fromTo(timelineItems,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.designer-timeline',
            start: 'top 80%',
          }
        }
      );
    }
  }

  // ── Fallback: IntersectionObserver ──
  useFallback() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .glass-card').forEach(el => {
      observer.observe(el);
    });

    // Stat counters
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target || el.textContent) || 0;
          const suffix = el.dataset.suffix || '+';
          this.countUp(el, 0, target, 2000, suffix);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(el => {
      statObserver.observe(el);
    });
  }

  countUp(el, start, end, duration, suffix) {
    const range = end - start;
    const startTime = performance.now();
    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + range * eased) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
}

// ── Lenis Smooth Scroll ──
class SmoothScroll {
  constructor() {
    this.lenis = null;
    this.init();
  }

  init() {
    if (typeof Lenis === 'undefined') return;

    this.lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    // Integrate with GSAP ScrollTrigger
    if (window.ScrollTrigger) {
      this.lenis.on('scroll', window.ScrollTrigger.update);
    }

    const raf = (time) => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}

// ── Swiper Initialization ──
class SwiperInit {
  constructor() {
    if (typeof Swiper === 'undefined') return;
    this.initFeatured();
    this.initTestimonials();
  }

  initFeatured() {
    const el = document.querySelector('.featured-swiper');
    if (!el) return;

    new Swiper('.featured-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 24,
      centeredSlides: false,
      loop: true,
      speed: 800,
      autoplay: { delay: 3500, disableOnInteraction: false },
      navigation: {
        nextEl: '.featured-next',
        prevEl: '.featured-prev',
      },
      pagination: {
        el: '.featured-pagination',
        clickable: true,
      },
      breakpoints: {
        320: { slidesPerView: 1.2 },
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.2 },
      }
    });
  }

  initTestimonials() {
    const el = document.querySelector('.testimonial-swiper');
    if (!el) return;

    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      speed: 800,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }
    });
  }
}

// ── GLightbox Init ──
class LightboxInit {
  constructor() {
    if (typeof GLightbox === 'undefined') return;

    this.lb = GLightbox({
      touchNavigation: true,
      loop: true,
      autoplayVideos: true,
      openEffect: 'zoom',
      closeEffect: 'fade',
    });
  }
}

// ── Initialize all ──
document.addEventListener('DOMContentLoaded', () => {
  // Delay animations till after intro
  const initDelay = () => {
    new ScrollAnimations();
    new SmoothScroll();
    new SwiperInit();
    new LightboxInit();
  };

  // If intro exists, wait for it
  if (document.getElementById('intro-overlay')) {
    // Listen for intro completion
    const checkIntro = setInterval(() => {
      if (document.getElementById('intro-overlay')?.classList.contains('hidden')) {
        clearInterval(checkIntro);
        setTimeout(initDelay, 300);
      }
    }, 100);
    // Also init after max 8s no matter what
    setTimeout(() => { clearInterval(checkIntro); initDelay(); }, 8000);
  } else {
    initDelay();
  }
});
