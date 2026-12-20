/**
 * Kuldeep Sapariya Portfolio - Interactive Scripts
 */
(function () {
  'use strict';

  const THEME_KEY = 'portfolio-theme';

  /* ------------------------------------------------------------------------
     Theme Management (Light / Dark / System)
     ------------------------------------------------------------------------ */
  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || 'system';
    } catch (e) {
      return 'system';
    }
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');

    const resolved =
      theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : theme;

    root.classList.add(resolved);

    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
    });
  }

  function setTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    applyTheme(theme);
  }

  applyTheme(getStoredTheme());

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getStoredTheme() === 'system') {
      applyTheme('system');
    }
  });

  document.querySelectorAll('[data-theme-menu]').forEach((menu) => {
    const toggle = menu.querySelector('[data-theme-toggle]');
    const dropdown = menu.querySelector('[data-theme-dropdown]');

    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains('open');
      document.querySelectorAll('[data-theme-dropdown]').forEach((d) => d.classList.remove('open'));
      if (!isOpen) dropdown.classList.add('open');
    });

    menu.querySelectorAll('[data-set-theme]').forEach((option) => {
      option.addEventListener('click', () => {
        setTheme(option.getAttribute('data-set-theme'));
        dropdown.classList.remove('open');
      });
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('[data-theme-dropdown]').forEach((d) => d.classList.remove('open'));
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function setMobileMenu(open) {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('open', open);
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
    }
  }

  mobileBtn?.addEventListener('click', () => {
    setMobileMenu(!mobileMenu.classList.contains('open'));
  });

  document.querySelectorAll('.nav-mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     Active Nav Link on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let currentId = '';

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     Project Preview Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('preview-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalClose = document.getElementById('modal-close');

  function closeModal() {
    modal?.classList.remove('open');
  }

  document.querySelectorAll('[data-preview-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      modalImg.src = btn.getAttribute('data-preview-img') || '';
      modalImg.alt = btn.getAttribute('data-preview-title') || 'Project Preview';
      modalTitle.textContent = btn.getAttribute('data-preview-title') || 'Project Preview';
      modalDesc.textContent = btn.getAttribute('data-preview-desc') || '';
      modal.classList.add('open');
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();
