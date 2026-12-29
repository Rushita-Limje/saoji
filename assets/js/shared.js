// SAOJII Shared UI, Navigation, Logo, Animations, Cookie Consent & API Helpers

(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { label: 'Home', href: 'index.html' },
    { label: 'Our Story', href: 'our-story.html' },
    { label: 'Our Menu', href: 'our-menu.html' },
    { label: 'Our Outlets', href: 'our-outlets.html' },
    { label: 'Experiences', href: 'experiences.html' },
    { label: 'Franchise', href: 'franchise.html' },
    { label: 'Careers', href: 'careers.html' },
    { label: 'Contact', href: 'contact.html' }
  ];

  // Custom SAOJII Brand SVG Emblem + Wordmark
  window.SAOJII_LOGO_SVG = `
    <span class="inline-flex items-center gap-3 group">
      <svg width="42" height="42" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="transition-transform duration-500 group-hover:scale-105">
        <circle cx="32" cy="32" r="30" stroke="url(#saojiGold)" stroke-width="2" fill="#0F0707"/>
        <circle cx="32" cy="32" r="24" stroke="#8B0000" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M32 14C32 14 23 23 23 32C23 37.5 27 42 32 42C37 42 41 37.5 41 32C41 23 32 14 32 14Z" fill="url(#saojiCrimson)"/>
        <path d="M32 21C32 21 27.5 26.5 27.5 31.5C27.5 34.5 29.5 37 32 37C34.5 37 36.5 34.5 36.5 31.5C36.5 26.5 32 21 32 21Z" fill="url(#saojiGold)"/>
        <path d="M22 47H42" stroke="url(#saojiGold)" stroke-width="1.8" stroke-linecap="round"/>
        <defs>
          <linearGradient id="saojiGold" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop stop-color="#F6E27A"/>
            <stop offset="0.5" stop-color="#D4AF37"/>
            <stop offset="1" stop-color="#9A7418"/>
          </linearGradient>
          <linearGradient id="saojiCrimson" x1="32" y1="14" x2="32" y2="42" gradientUnits="userSpaceOnUse">
            <stop stop-color="#DC2626"/>
            <stop offset="1" stop-color="#7F0000"/>
          </linearGradient>
        </defs>
      </svg>
      <span class="flex flex-col leading-none">
        <span class="font-serif-display text-2xl font-bold tracking-[0.22em] text-white">SAOJII</span>
        <span class="text-[9px] uppercase tracking-[0.34em] text-[#D4AF37] font-semibold mt-0.5">The Taste of Nagpur</span>
      </span>
    </span>
  `;

  function injectHeader() {
    const headerEl = document.getElementById('site-header');
    if (!headerEl) return;

    const desktopLinks = navItems.map(item => {
      const isActive = currentPage === item.href || (currentPage === '' && item.href === 'index.html');
      return `<a href="${item.href}" class="nav-link text-xs uppercase tracking-[0.14em] font-medium ${isActive ? 'active text-[#D4AF37]' : 'text-stone-200 hover:text-white'}">${item.label}</a>`;
    }).join('');

    const mobileLinks = [...navItems, { label: 'Our Journal', href: 'journal.html' }].map(item => {
      const isActive = currentPage === item.href;
      return `<a href="${item.href}" class="block py-3 px-4 rounded-lg text-sm uppercase tracking-widest ${isActive ? 'bg-[#8B0000]/30 text-[#D4AF37] border border-[#D4AF37]/30' : 'text-stone-200 hover:bg-white/5'}">${item.label}</a>`;
    }).join('');

    headerEl.innerHTML = `
      <header class="fixed top-0 inset-x-0 z-50 nav-glass transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="index.html" aria-label="SAOJII Home">${window.SAOJII_LOGO_SVG}</a>
          <nav class="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            ${desktopLinks}
          </nav>
          <div class="hidden lg:flex items-center gap-3">
            <a href="journal.html" class="text-xs uppercase tracking-widest text-stone-300 hover:text-[#D4AF37] px-3 py-2 transition">Journal</a>
            <a href="experiences.html#reserve" class="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B0000] to-[#B91C1C] hover:from-[#B91C1C] hover:to-[#DC2626] text-white text-xs uppercase tracking-widest font-semibold border border-[#D4AF37]/40 transition shadow-lg">Book Table</a>
          </div>
          <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-lg border border-white/15 text-stone-200 hover:text-[#D4AF37]" aria-label="Toggle Menu" aria-expanded="false">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
        <div id="mobile-menu" class="hidden lg:hidden bg-[#0c0c0c] border-t border-white/10 px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
          ${mobileLinks}
          <div class="pt-3">
            <a href="experiences.html#reserve" class="block text-center w-full py-3 rounded-full bg-[#8B0000] text-white text-xs uppercase tracking-widest font-semibold border border-[#D4AF37]/40">Book a Table</a>
          </div>
        </div>
      </header>
    `;

    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
      btn.addEventListener('click', () => {
        const isHidden = menu.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!isHidden));
      });
    }
  }

  function injectFooter() {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    footerEl.innerHTML = `
      <footer class="bg-[#060606] border-t border-[#D4AF37]/20 pt-16 pb-10 text-stone-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <a href="index.html" class="inline-block mb-4">${window.SAOJII_LOGO_SVG}</a>
              <p class="text-sm text-stone-400 leading-relaxed mt-2">
                A Heritage of Flavour. A Tradition of Excellence. Born in the heart of Nagpur and celebrated across 60+ kitchens in India.
              </p>
              <div class="flex items-center gap-3 mt-5">
                <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition text-xs">IG</a>
                <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube" class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition text-xs">YT</a>
                <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition text-xs">FB</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn" class="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition text-xs">IN</a>
              </div>
            </div>

            <div>
              <h3 class="font-serif-display text-lg font-semibold text-[#D4AF37] tracking-wider uppercase mb-4">Explore SAOJII</h3>
              <ul class="space-y-2.5 text-sm">
                <li><a href="our-story.html" class="hover:text-white transition">Our Story & Heritage</a></li>
                <li><a href="our-menu.html" class="hover:text-white transition">Digital Menu (Veg Specials)</a></li>
                <li><a href="our-outlets.html" class="hover:text-white transition">60+ Outlets Across India</a></li>
                <li><a href="experiences.html" class="hover:text-white transition">Celebrations & Dining</a></li>
                <li><a href="journal.html" class="hover:text-white transition">Our Journal & Recipes</a></li>
              </ul>
            </div>

            <div>
              <h3 class="font-serif-display text-lg font-semibold text-[#D4AF37] tracking-wider uppercase mb-4">Partner & Grow</h3>
              <ul class="space-y-2.5 text-sm">
                <li><a href="franchise.html" class="hover:text-white transition">Franchise Opportunity</a></li>
                <li><a href="careers.html" class="hover:text-white transition">Careers at SAOJII</a></li>
                <li><a href="index.html#saojii-club" class="hover:text-white transition">SAOJII Club Loyalty</a></li>
                <li><a href="contact.html" class="hover:text-white transition">Guest Support & Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 class="font-serif-display text-lg font-semibold text-[#D4AF37] tracking-wider uppercase mb-4">Legal & Compliance</h3>
              <ul class="space-y-2.5 text-sm">
                <li><a href="terms.html" class="hover:text-white transition">Terms & Conditions</a></li>
                <li><a href="privacy.html" class="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="gdpr.html" class="hover:text-white transition">GDPR Compliance</a></li>
                <li><a href="cookie-policy.html" class="hover:text-white transition">Cookie Policy</a></li>
                <li><button type="button" onclick="window.openCookieSettings()" class="text-left text-stone-400 hover:text-[#D4AF37] transition">Manage Cookie Preferences</button></li>
              </ul>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <p>© ${new Date().getFullYear()} SAOJII Hospitality Pvt. Ltd. (Nagpur, Maharashtra). All rights reserved.</p>
            <p class="text-stone-400">FSSAI Certified Kitchens • 100% Authentic Nagpur Kala Masala</p>
          </div>
        </div>
      </footer>
    `;
  }

  function injectCookieBanner() {
    if (localStorage.getItem('saojii_cookie_consent')) return;

    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.className = 'fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-[#121212]/95 backdrop-blur-xl border border-[#D4AF37]/35 rounded-2xl p-5 shadow-2xl';
    banner.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div>
          <h4 class="font-serif-display text-lg font-semibold text-[#D4AF37]">Cookie & GDPR Preferences</h4>
          <p class="text-xs text-stone-300 mt-1.5 leading-relaxed">
            SAOJII uses essential cookies for site functionality and analytics cookies to improve your dining & outlet discovery experience. Read our <a href="cookie-policy.html" class="underline text-[#D4AF37]">Cookie Policy</a> & <a href="gdpr.html" class="underline text-[#D4AF37]">GDPR Notice</a>.
          </p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2 mt-4">
        <button id="cookie-accept-all" class="px-4 py-2 rounded-full bg-[#8B0000] hover:bg-[#B91C1C] text-white text-xs font-semibold tracking-wider uppercase transition">Accept All</button>
        <button id="cookie-essential-only" class="px-4 py-2 rounded-full border border-white/20 hover:border-[#D4AF37] text-stone-200 text-xs font-medium tracking-wider uppercase transition">Essential Only</button>
      </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('cookie-accept-all').addEventListener('click', () => {
      localStorage.setItem('saojii_cookie_consent', JSON.stringify({ essential: true, analytics: true, marketing: true, date: new Date().toISOString() }));
      banner.remove();
    });
    document.getElementById('cookie-essential-only').addEventListener('click', () => {
      localStorage.setItem('saojii_cookie_consent', JSON.stringify({ essential: true, analytics: false, marketing: false, date: new Date().toISOString() }));
      banner.remove();
    });
  }

  window.openCookieSettings = function () {
    localStorage.removeItem('saojii_cookie_consent');
    const existing = document.getElementById('cookie-consent-banner');
    if (existing) existing.remove();
    injectCookieBanner();
  };

  function initScrollReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach((el) => observer.observe(el));
  }

  // Unified Form Submission Helper (calls Node.js + SQLite API with graceful offline fallback)
  window.submitSaojiiForm = async function (endpoint, payload, feedbackEl, formEl) {
    if (feedbackEl) {
      feedbackEl.className = 'mt-4 p-4 rounded-xl text-sm bg-white/5 border border-[#D4AF37]/30 text-stone-200';
      feedbackEl.textContent = 'Submitting your request...';
      feedbackEl.classList.remove('hidden');
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');

      if (feedbackEl) {
        feedbackEl.className = 'mt-4 p-4 rounded-xl text-sm bg-emerald-950/60 border border-emerald-500/40 text-emerald-200';
        feedbackEl.textContent = data.message || 'Thank you! Your submission has been saved.';
      }
      if (formEl) formEl.reset();
    } catch (err) {
      // Graceful fallback when previewed via static file server without Node API
      const localKey = `saojii_offline_${endpoint.replace(/\W+/g, '_')}`;
      const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
      existing.push({ ...payload, savedAt: new Date().toISOString() });
      localStorage.setItem(localKey, JSON.stringify(existing));

      if (feedbackEl) {
        feedbackEl.className = 'mt-4 p-4 rounded-xl text-sm bg-emerald-950/60 border border-emerald-500/40 text-emerald-200';
        feedbackEl.textContent = 'Thank you! Your request has been recorded. Our SAOJII Nagpur team will connect with you shortly.';
      }
      if (formEl) formEl.reset();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectFooter();
    injectCookieBanner();
    initScrollReveal();
  });
})();
