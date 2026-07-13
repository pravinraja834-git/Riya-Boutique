/* ============================================================
   MAIN APP — Riya Designer Boutique
   ============================================================ */

// ── Shared Navigation HTML Generator ──
const NAV_HTML = `
  <div id="scroll-progress"></div>
  <canvas id="floating-canvas"></canvas>
  <div id="mouse-spotlight"></div>
  <div id="cursor-dot"></div>
  <div id="cursor-ring"></div>

  <nav id="navbar">
    <a href="index.html" class="nav-logo">
      <img src="assets/logo.png" alt="Riya Designer Boutique Logo">
    </a>
    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="bridal.html">Bridal</a>
      <a href="kids.html">Kids</a>
      <a href="blouse.html">Blouses</a>
      <a href="custom-studio.html">Studio</a>
      <a href="gallery.html">Gallery</a>
      <a href="contact.html" class="nav-cta">Book Now</a>
    </div>
    <button class="nav-hamburger" id="nav-hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="mobile-nav" id="mobile-nav">
    <button class="mobile-nav-close" id="mobile-nav-close">✕</button>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="bridal.html">Bridal</a>
    <a href="kids.html">Kids</a>
    <a href="blouse.html">Blouses</a>
    <a href="custom-studio.html">Studio</a>
    <a href="gallery.html">Gallery</a>
    <a href="contact.html">Contact</a>
  </div>

  <a href="https://wa.me/917092691692" target="_blank" rel="noopener" id="whatsapp-float" aria-label="Chat on WhatsApp">
    <div class="whatsapp-pulse"></div>
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
    </svg>
  </a>
`;

// ── Shared Footer HTML ──
const FOOTER_HTML = `
  <footer id="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/logo.png" alt="Riya Designer Boutique">
          <p>Crafting dreams into reality — where tradition meets elegance. Every stitch tells your story.</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://wa.me/917092691692" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Collections</h4>
          <ul>
            <li><a href="bridal.html">Bridal Lehengas</a></li>
            <li><a href="bridal.html">Designer Gowns</a></li>
            <li><a href="kids.html">Kids Wear</a></li>
            <li><a href="blouse.html">Blouse Designs</a></li>
            <li><a href="gallery.html">Gallery</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Studio</h4>
          <ul>
            <li><a href="custom-studio.html">Custom Design</a></li>
            <li><a href="about.html">Our Story</a></li>
            <li><a href="contact.html">Appointments</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+917092691692">📞 +91 70926 91692</a></li>
            <li><a href="https://wa.me/917092691692">💬 WhatsApp</a></li>
            <li><a href="mailto:riyaboutique@gmail.com">✉ riyaboutique@gmail.com</a></li>
            <li><a href="contact.html">📍 Visit Us</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2025 <span class="gold-text">Riya Designer Boutique</span>. All rights reserved.</p>
        <p>Crafted with ❤️ for the Modern Woman</p>
      </div>
    </div>
  </footer>
`;

// ── Inject Shared Elements ──
document.addEventListener('DOMContentLoaded', () => {
  // Inject nav + footer if not already in page
  const navWrapper = document.getElementById('nav-wrapper');
  if (navWrapper) navWrapper.innerHTML = NAV_HTML;

  const footerWrapper = document.getElementById('footer-wrapper');
  if (footerWrapper) footerWrapper.innerHTML = FOOTER_HTML;

  // Active nav highlight
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, #mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });

  // ── Mobile Hamburger Menu Toggle ──
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  function openMobileNav() {
    if (mobileNav) mobileNav.classList.add('open');
    if (hamburger) hamburger.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scroll behind overlay
  }

  function closeMobileNav() {
    if (mobileNav) mobileNav.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileNav && mobileNav.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileNav);
  }

  // Close menu when a mobile nav link is tapped
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // Close menu when clicking outside (on the backdrop)
  document.addEventListener('click', (e) => {
    if (
      mobileNav &&
      mobileNav.classList.contains('open') &&
      !mobileNav.contains(e.target) &&
      e.target !== hamburger &&
      !hamburger.contains(e.target)
    ) {
      closeMobileNav();
    }
  });
});

// ── Custom Design Studio Logic ──
class CustomStudio {
  constructor() {
    this.currentStep = 0;
    this.selections = {};
    this.steps = ['fabric', 'color', 'neck', 'sleeve', 'embroidery', 'preview'];
    this.init();
  }

  init() {
    const studioEl = document.getElementById('custom-studio');
    if (!studioEl) return;

    this.renderStep(0);
    this.bindStepNav();
  }

  renderStep(index) {
    document.querySelectorAll('.studio-step').forEach((el, i) => {
      el.classList.remove('active', 'done');
      if (i < index) el.classList.add('done');
      if (i === index) el.classList.add('active');
    });

    document.querySelectorAll('.studio-content-panel').forEach((panel, i) => {
      panel.classList.toggle('active', i === index);
    });

    this.updatePreview();
  }

  bindStepNav() {
    document.querySelectorAll('.studio-step').forEach((el, i) => {
      el.addEventListener('click', () => {
        if (i <= this.currentStep) {
          this.currentStep = i;
          this.renderStep(i);
        }
      });
    });

    document.querySelectorAll('.studio-next').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.currentStep < this.steps.length - 1) {
          this.currentStep++;
          this.renderStep(this.currentStep);
        }
      });
    });

    document.querySelectorAll('.studio-prev').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.currentStep > 0) {
          this.currentStep--;
          this.renderStep(this.currentStep);
        }
      });
    });

    document.querySelectorAll('.option-item').forEach(item => {
      item.addEventListener('click', () => {
        const group = item.dataset.group;
        document.querySelectorAll(`.option-item[data-group="${group}"]`)
          .forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        this.selections[group] = item.dataset.value;
        this.updatePreview();
      });
    });
  }

  updatePreview() {
    const preview = document.getElementById('studio-preview');
    if (!preview) return;

    const fabricColors = {
      silk: '#E8D5B7', velvet: '#4a1060', georgette: '#D4A5A5', crepe: '#C9B1D0',
      net: '#F0E6FF', cotton: '#DDEEFF'
    };

    const dressColors = {
      purple: '#6b21a8', red: '#dc2626', pink: '#db2777', gold: '#D4AF37',
      green: '#15803d', blue: '#1d4ed8', ivory: '#F5F0E8', black: '#1a1a1a'
    };

    const fabric = this.selections.fabric || 'silk';
    const color = this.selections.color || 'purple';
    const neck = this.selections.neck || 'round';
    const sleeve = this.selections.sleeve || 'full';
    const embroidery = this.selections.embroidery || 'aari';

    const mainColor = dressColors[color] || '#6b21a8';
    const fabricTex = fabricColors[fabric] || '#E8D5B7';

    preview.innerHTML = `
      <div style="text-align:center;">
        <div style="
          width: 120px;
          height: 200px;
          background: ${mainColor};
          border-radius: 60px 60px 80px 80px;
          margin: 0 auto 20px;
          position: relative;
          box-shadow: 0 10px 40px rgba(0,0,0,0.4), 0 0 0 3px rgba(212,175,55,0.3);
          background-image: repeating-linear-gradient(
            45deg,
            rgba(255,255,255,0.05) 0px,
            rgba(255,255,255,0.05) 2px,
            transparent 2px,
            transparent 8px
          );
        ">
          <!-- Neck -->
          <div style="
            position:absolute; top:0; left:50%; transform:translateX(-50%);
            width:40px; height:20px;
            background:rgba(253,224,192,0.9);
            border-radius: ${neck === 'round' ? '50%' : neck === 'v-neck' ? '0 0 60% 60%' : '10px'};
          "></div>
          <!-- Embroidery hint -->
          <div style="
            position:absolute; bottom:30px; left:50%; transform:translateX(-50%);
            width:80px; height:3px;
            background: #D4AF37;
            border-radius: 2px;
            box-shadow: 0 0 8px rgba(212,175,55,0.6);
          "></div>
          <div style="
            position:absolute; bottom:24px; left:50%; transform:translateX(-50%);
            width:60px; height:2px;
            background: rgba(212,175,55,0.5);
            border-radius: 2px;
          "></div>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px; text-align:left; max-width:200px; margin:0 auto;">
          ${Object.entries(this.selections).map(([k, v]) => `
            <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
              <span style="color:rgba(255,255,255,0.5); text-transform:capitalize;">${k}</span>
              <span style="color:#D4AF37; text-transform:capitalize;">${v}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

// ── Gallery Filter ──
class GalleryFilter {
  constructor() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    if (!filterTabs.length) return;

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;
        document.querySelectorAll('.gallery-item, .bridal-item').forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
}

// ── Contact Form ──
class ContactForm {
  constructor() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.submit(form);
    });
  }

  submit(form) {
    const btn = form.querySelector('[type="submit"]');
    const name = form.querySelector('[name="name"]')?.value || '';
    const phone = form.querySelector('[name="phone"]')?.value || '';
    const service = form.querySelector('[name="service"]')?.value || '';
    const message = form.querySelector('[name="message"]')?.value || '';

    const waMessage = `Hello Riya Designer Boutique! 👋%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Message:* ${message}`;
    const waUrl = `https://wa.me/917092691692?text=${waMessage}`;

    btn.textContent = 'Redirecting...';
    btn.disabled = true;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      btn.textContent = 'Sent! ✓';
      form.reset();
    }, 800);
  }
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  new CustomStudio();
  new GalleryFilter();
  new ContactForm();

  // Appointment date min = today
  const dateInput = document.getElementById('appointment-date');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }
});
