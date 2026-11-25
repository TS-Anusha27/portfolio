/* ==========================================================================
   Anusha T S — Portfolio Interactions
   Vanilla JS: In-memory theme toggle, neural-network canvas, typing roles,
               project filters, carousels, detail modal, lightbox, mailto form
   ========================================================================== */

(() => {
  'use strict';

  const FALLBACK_ICONS = {
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    'arrow-down-right': '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    'maximize-2': '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'code-2': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    'bar-chart-3': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };

  function renderIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
      return;
    }
    document.querySelectorAll('i[data-lucide]').forEach((el) => {
      const name = el.getAttribute('data-lucide');
      const paths = FALLBACK_ICONS[name];
      if (!paths) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = paths;
      el.replaceWith(svg);
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // In-memory theme state only (no localStorage)
  let currentTheme = 'light';

  // Project catalog powering carousels, detail modal, and zoom lightbox
  const PROJECTS = {
    healthverse: {
      title: 'HealthVerse — Healthcare Coordination Platform',
      kicker: 'Web & App • Role-Based Healthcare Platform',
      summary:
        'Web platform with separate interfaces for patients, doctors, and ambulance drivers, built around role-specific journeys.',
      description:
        'HealthVerse connects patients, doctors, and ambulance responders inside role-specific workflows. The patient portal brings together daily health tracking, appointment scheduling, AI triage, video consultation, medicine reminders, blood donation requests, live hospital queue/bed visibility, ABHA-linked medical records, and one-tap emergency SOS.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Separate interfaces for patients, doctors, and ambulance drivers built around role-specific journeys',
        'Patient portal with health score dashboard, appointment booking, AI triage, and video consultation',
        'Medicine reminders and blood donation request coordination',
        'Nearby hospitals view with live wait time, queue length, and bed availability',
        'ABHA-linked health records timeline and emergency SOS button'
      ],
      links: [
        { label: 'Live Demo', url: 'https://healthverse-tan.vercel.app/', primary: true, icon: 'external-link' },
        { label: 'GitHub', url: 'https://github.com/TS-Anusha27/healthverse.git', primary: false, icon: 'github' }
      ],
      isPhone: false,
      slides: [
        {
          src: 'assets/projects/healthverse-home.png',
          caption: 'Patient Portal Dashboard & Health Score'
        },
        {
          src: 'assets/projects/healthverse-medicines-hospitals.png',
          caption: 'Medicine Reminders & Live Nearby Hospitals'
        },
        {
          src: 'assets/projects/healthverse-find-book.png',
          caption: 'Find Specialists, AI Triage & Appointment Booking'
        },
        {
          src: 'assets/projects/healthverse-records.png',
          caption: 'ABHA-Linked Health Records Timeline'
        }
      ]
    },
    econlens: {
      title: 'EconLens AI — Economic Opportunity & Bottleneck Intelligence',
      kicker: 'AI & Analytics • Team NeuroX',
      summary:
        'Analyzes why a region is not growing despite having resources and potential, with drill-down from country and state to district and local area.',
      description:
        'Built with Team NeuroX, EconLens AI diagnoses regional growth gaps by combining potential vs output scoring with economic health indicators and root-bottleneck analysis. Users can drill down from country and state to district and local areas (demonstrated on Pollachi, Coimbatore District), test interventions in a What-If policy simulator, compare regions side by side, and query the "Ask EconLens AI" assistant.',
      stack: [],
      features: [
        'Hierarchical drill-down from country and state to district and local area (demo region: Pollachi, Coimbatore District)',
        'Potential vs output vs gap scoring paired with economic health indicators',
        'Root-bottleneck analysis and prioritized regional action plans',
        'What-If policy simulator with adjustable levers and side-by-side region comparison',
        'Interactive "Ask EconLens AI" assistant for exploring regional metrics'
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/TS-Anusha27/Econlens-AI.git', primary: false, icon: 'github' }
      ],
      isPhone: false,
      slides: [
        {
          src: 'assets/projects/econlens-overview.png',
          caption: 'Potential vs Output vs Gap Overview (Pollachi)'
        },
        {
          src: 'assets/projects/econlens-select-location.png',
          caption: 'Country, State, District & Local Area Drill-Down'
        },
        {
          src: 'assets/projects/econlens-health-glance.png',
          caption: 'Economic Health Indicators & Root-Bottleneck Analysis'
        },
        {
          src: 'assets/projects/econlens-simulator.png',
          caption: 'What-If Policy Simulator with Adjustable Levers'
        },
        {
          src: 'assets/projects/econlens-compare.png',
          caption: 'Side-by-Side Region Comparison & Ask EconLens AI'
        }
      ]
    },
    dashcam: {
      title: 'DashCam Pro — AI-Powered Road Safety System',
      kicker: 'AI & Computer Vision • Hackathon (Team NeuroX)',
      summary:
        'Dual-camera accident-prevention system pairing driver monitoring with road-facing hazard detection.',
      description:
        'Developed as a hackathon prototype with Team NeuroX, DashCam Pro monitors both the driver and the road ahead. It detects driver drowsiness via MediaPipe facial landmarks (EAR/MAR), identifies road hazards in real time with YOLOv8, fuses GPS, gyroscope, and accelerometer signals to detect accidents, and falls back to SMS SOS alerts when mobile internet is unavailable. The DashGuard companion dashboard provides live view, playback, accident clips, configurable alerts, demo mode, SOS flow explanation, and multilingual support.',
      stack: ['Python', 'YOLOv8', 'MediaPipe', 'OpenCV', 'Sensor Fusion', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Driver drowsiness detection with MediaPipe facial landmarks (EAR/MAR)',
        'Real-time road-facing hazard detection powered by YOLOv8 and OpenCV',
        'GPS, gyroscope, and accelerometer fusion for reliable accident detection',
        'SMS-fallback SOS alerts when internet connectivity is unavailable',
        'DashGuard dashboard: live view, playback, accident clips, configurable alert notifications, demo mode, SOS flow explanation, and multilingual support'
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/TS-Anusha27/dashcam_pro.git', primary: false, icon: 'github' }
      ],
      isPhone: false,
      slides: [
        {
          src: 'assets/projects/dashcam-dashboard.png',
          caption: 'DashGuard Live View & Playback Dashboard'
        },
        {
          src: 'assets/projects/dashcam-sos.png',
          caption: 'Automated Accident Detection & SMS-Fallback SOS Flow'
        },
        {
          src: 'assets/projects/dashcam-alerts.png',
          caption: 'Configurable Alert Notifications & Multilingual Controls'
        },
        {
          src: 'assets/projects/dashcam-device-concept.png',
          caption: 'Prototype concept render'
        }
      ]
    },
    habitflow: {
      title: 'HabitFlow — Habit & Goal Tracking App',
      kicker: 'Web & App • Mobile-First Productivity',
      summary:
        'Mobile-friendly app for daily and weekly habits, streak tracking, XP levels, monthly activity heatmap, progress rings, a 14-day completion chart, top-streak ranking, and notes.',
      description:
        'HabitFlow helps users sustain daily and weekly routines through visual feedback and lightweight gamification. Built with HTML, CSS, JavaScript, Firebase Authentication, Cloud Firestore for cross-device sync, and Chart.js analytics for 14-day completion trends, monthly heatmaps, progress rings, XP leveling, top-streak rankings, and quick notes.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Authentication', 'Cloud Firestore', 'Chart.js'],
      features: [
        'Daily and weekly habit tracking with streaks, XP levels, and top-streak ranking',
        'Monthly activity heatmap, progress rings, and 14-day completion chart via Chart.js',
        'Integrated notes view for reflections alongside habit consistency',
        'Firebase Authentication and Cloud Firestore for cross-device persistence'
      ],
      // PLACEHOLDER LINK: Replace https://github.com/TS-Anusha27 with the dedicated HabitFlow repository URL when available
      links: [
        { label: 'GitHub', url: 'https://github.com/TS-Anusha27', primary: false, icon: 'github' }
      ],
      isPhone: true,
      slides: [
        {
          src: 'assets/projects/habitflow-dashboard.jpg',
          caption: 'Habit Dashboard, XP Level & Progress Rings'
        },
        {
          src: 'assets/projects/habitflow-streaks.jpg',
          caption: 'Streak Tracking & Top-Streak Ranking'
        },
        {
          src: 'assets/projects/habitflow-progress.jpg',
          caption: 'Monthly Activity Heatmap & 14-Day Completion Chart'
        },
        {
          src: 'assets/projects/habitflow-notes.jpg',
          caption: 'Notes & Daily Reflections'
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (In-Memory Only)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const darkIcon = toggleBtn.querySelector('.theme-icon-dark');
    const lightIcon = toggleBtn.querySelector('.theme-icon-light');

    function applyTheme(theme) {
      currentTheme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      const isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      if (darkIcon && lightIcon) {
        darkIcon.hidden = isDark;
        lightIcon.hidden = !isDark;
      }
    }

    applyTheme(currentTheme);

    toggleBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (!navToggle || !navMenu) return;

    function closeMenu() {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', () => {
      const willOpen = !navMenu.classList.contains('open');
      navMenu.classList.toggle('open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress, Back-to-Top & Active Nav Section
     ------------------------------------------------------------------------ */
  function initScrollFeatures() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = `${pct}%`;
      }
      if (backToTop) {
        backToTop.classList.toggle('visible', scrollTop > 420);
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Animated Counters
     ------------------------------------------------------------------------ */
  function initRevealAndCounters() {
    const revealEls = document.querySelectorAll('.reveal');
    const counterEls = document.querySelectorAll('[data-counter]');

    function animateCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = parseFloat(el.dataset.target || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);

      if (prefersReducedMotion) {
        el.textContent = target.toFixed(decimals);
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = value.toFixed(decimals);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toFixed(decimals);
        }
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      counterEls.forEach(animateCounter);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Hero Typing Effect
     ------------------------------------------------------------------------ */
  function initTypingRoles() {
    const target = document.getElementById('typing-role');
    if (!target) return;

    const roles = [
      'AI & Data Science Undergraduate',
      'Computer Vision Enthusiast',
      'Hackathon Builder',
      'President, ASI Student Chapter'
    ];

    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function step() {
      const current = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 34);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          setTimeout(step, 1800);
          return;
        }
        setTimeout(step, 62);
      }
    }

    setTimeout(step, 1800);
  }

  /* ------------------------------------------------------------------------
     Hero Neural-Network / Particle Canvas
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function createParticles() {
      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 145;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.24;
            ctx.strokeStyle = `rgba(212, 175, 55, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(212, 175, 55, 0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    window.addEventListener('resize', () => {
      if (rafId) cancelAnimationFrame(rafId);
      resize();
      drawFrame();
    });
  }

  /* ------------------------------------------------------------------------
     Optional Profile Photo & ASI Event Photos Check (Graceful Fallback)
     ------------------------------------------------------------------------ */
  function initOptionalMediaChecks() {
    // 1. Profile avatar swap: checks assets/profile.jpg via Image() loader
    //    (compatible with both file:// and HTTP hosting)
    const avatarContainers = document.querySelectorAll('[data-profile-avatar]');
    if (avatarContainers.length) {
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0) {
          avatarContainers.forEach((box) => {
            const monogram = box.querySelector('.avatar-monogram');
            const photo = box.querySelector('.avatar-photo');
            if (photo) {
              photo.src = 'assets/profile.jpg';
              photo.hidden = false;
            }
            if (monogram) {
              monogram.hidden = true;
            }
          });
        }
      };
      probe.onerror = () => {
        // Keep the default "AT" monogram visible when assets/profile.jpg is not present
      };
      probe.src = 'assets/profile.jpg';
    }

    // 2. ASI Event Photos slot: assets/asi-event-1.jpg & assets/asi-event-2.jpg
    const gallery = document.getElementById('asi-event-gallery');
    const grid = document.getElementById('asi-event-gallery-grid');
    if (!gallery || !grid) return;

    const eventPhotos = [
      { src: 'assets/asi-event-1.jpg', alt: 'ASI Student Chapter inauguration highlight 1' },
      { src: 'assets/asi-event-2.jpg', alt: 'ASI Student Chapter inauguration highlight 2' }
    ];

    eventPhotos.forEach((item) => {
      const imgProbe = new Image();
      imgProbe.onload = () => {
        if (imgProbe.naturalWidth > 0) {
          const imgEl = document.createElement('img');
          imgEl.src = item.src;
          imgEl.alt = item.alt;
          imgEl.loading = 'lazy';
          grid.appendChild(imgEl);
          gallery.hidden = false;
        }
      };
      imgProbe.onerror = () => {
        // Gallery stays hidden gracefully when event photos are missing
      };
      imgProbe.src = item.src;
    });
  }

  /* ------------------------------------------------------------------------
     Project Filter Chips
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const chips = Array.from(document.querySelectorAll('.filter-chip'));
    const cards = Array.from(document.querySelectorAll('.project-card'));
    if (!chips.length || !cards.length) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter || 'all';

        chips.forEach((btn) => {
          const isSelected = btn === chip;
          btn.classList.toggle('active', isSelected);
          btn.setAttribute('aria-pressed', String(isSelected));
        });

        cards.forEach((card) => {
          const categories = (card.dataset.categories || '').split(/\s+/);
          const visible = filter === 'all' || categories.includes(filter);
          card.hidden = !visible;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Carousels, Detail Modal & Zoom Lightbox
     ------------------------------------------------------------------------ */
  function initProjectsInteractive() {
    const activeSlides = {};
    const carousels = document.querySelectorAll('[data-carousel]');

    function setCarouselSlide(projectId, index) {
      const project = PROJECTS[projectId];
      const carousel = document.querySelector(`[data-carousel="${projectId}"]`);
      if (!project || !carousel) return;

      const total = project.slides.length;
      const safeIndex = ((index % total) + total) % total;
      activeSlides[projectId] = safeIndex;

      const slide = project.slides[safeIndex];
      const mainImg = carousel.querySelector('.carousel-main-img');
      const caption = carousel.querySelector('[data-carousel-caption]');
      const thumbs = carousel.querySelectorAll('.thumb-btn');

      if (mainImg) {
        mainImg.src = slide.src;
        mainImg.alt = `${project.title} — ${slide.caption}`;
      }
      if (caption) {
        caption.textContent = slide.caption;
      }
      thumbs.forEach((thumb, idx) => {
        thumb.classList.toggle('active', idx === safeIndex);
      });
    }

    carousels.forEach((carousel) => {
      const projectId = carousel.dataset.carousel;
      activeSlides[projectId] = 0;

      const prevBtn = carousel.querySelector('[data-carousel-prev]');
      const nextBtn = carousel.querySelector('[data-carousel-next]');
      const thumbs = carousel.querySelectorAll('.thumb-btn');

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          setCarouselSlide(projectId, (activeSlides[projectId] || 0) - 1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          setCarouselSlide(projectId, (activeSlides[projectId] || 0) + 1);
        });
      }
      thumbs.forEach((thumb) => {
        thumb.addEventListener('click', () => {
          const idx = parseInt(thumb.dataset.slideIndex || '0', 10);
          setCarouselSlide(projectId, idx);
        });
      });
    });

    /* --- Lightbox --- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxFrame = document.getElementById('lightbox-frame');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let lbProjectId = null;
    let lbIndex = 0;
    let lastFocusedBeforeLightbox = null;

    function renderLightbox() {
      const project = PROJECTS[lbProjectId];
      if (!project || !lightboxImg || !lightboxCaption || !lightboxCounter) return;
      const total = project.slides.length;
      lbIndex = ((lbIndex % total) + total) % total;
      const slide = project.slides[lbIndex];

      lightboxImg.src = slide.src;
      lightboxImg.alt = `${project.title} — ${slide.caption}`;
      lightboxCaption.textContent = `${project.title}: ${slide.caption}`;
      lightboxCounter.textContent = `${lbIndex + 1} / ${total}`;
      if (lightboxFrame) {
        lightboxFrame.classList.toggle('is-phone', Boolean(project.isPhone));
      }
    }

    function openLightbox(projectId, startIndex) {
      if (!PROJECTS[projectId] || !lightbox) return;
      lastFocusedBeforeLightbox = document.activeElement;
      lbProjectId = projectId;
      lbIndex = typeof startIndex === 'number' ? startIndex : activeSlides[projectId] || 0;
      renderLightbox();
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      if (modal && modal.hidden) {
        document.body.style.overflow = '';
      }
      if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
        lastFocusedBeforeLightbox.focus();
      }
    }

    document.querySelectorAll('[data-zoom-project]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openLightbox(trigger.dataset.zoomProject);
      });
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => {
        lbIndex -= 1;
        renderLightbox();
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => {
        lbIndex += 1;
        renderLightbox();
      });
    }
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
      lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
      });
    }

    /* --- Project Detail Modal --- */
    const modal = document.getElementById('project-modal');
    const modalKicker = document.getElementById('modal-project-kicker');
    const modalTitle = document.getElementById('modal-project-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    let lastFocusedBeforeModal = null;

    function openProjectModal(projectId) {
      const project = PROJECTS[projectId];
      if (!project || !modal || !modalBody) return;
      lastFocusedBeforeModal = document.activeElement;

      if (modalKicker) modalKicker.textContent = project.kicker;
      if (modalTitle) modalTitle.textContent = project.title;

      const stackHtml = project.stack.length
        ? `<ul class="tech-badges" aria-label="Technologies">${project.stack
            .map((tech) => `<li>${tech}</li>`)
            .join('')}</ul>`
        : '';

      const featuresHtml = project.features
        .map((feat) => `<li>${feat}</li>`)
        .join('');

      const linksHtml = project.links
        .map(
          (link) =>
            `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${
              link.primary ? 'btn-gold' : 'btn-outline'
            }"><i data-lucide="${link.icon}" aria-hidden="true"></i><span>${link.label}</span></a>`
        )
        .join('');

      const galleryHtml = project.slides
        .map(
          (slide, idx) => `
          <button type="button" class="modal-gallery-item ${project.isPhone ? 'is-phone' : ''}" data-modal-zoom="${idx}" aria-label="Zoom ${slide.caption}">
            <img src="${slide.src}" alt="${project.title} — ${slide.caption}" loading="lazy">
            <span>${slide.caption}</span>
          </button>`
        )
        .join('');

      modalBody.innerHTML = `
        <p>${project.description}</p>
        ${stackHtml}
        <div>
          <h3 class="goals-heading">Key Capabilities</h3>
          <ul class="project-features">${featuresHtml}</ul>
        </div>
        <div>
          <h3 class="goals-heading">Screenshots (Click to Zoom)</h3>
          <div class="modal-gallery-grid">${galleryHtml}</div>
        </div>
        <div class="project-actions">${linksHtml}</div>
      `;

      modalBody.querySelectorAll('[data-modal-zoom]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.modalZoom || '0', 10);
          openLightbox(projectId, idx);
        });
      });

      renderIcons();

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    }

    function closeProjectModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      if (!lightbox || lightbox.hidden) {
        document.body.style.overflow = '';
      }
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    }

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.dataset.openModal);
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', closeProjectModal);
    }
    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeProjectModal();
      });
    }

    // Keyboard navigation for Lightbox and Modal
    document.addEventListener('keydown', (event) => {
      if (lightbox && !lightbox.hidden) {
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') {
          lbIndex -= 1;
          renderLightbox();
        }
        if (event.key === 'ArrowRight') {
          lbIndex += 1;
          renderLightbox();
        }
        return;
      }

      if (modal && !modal.hidden && event.key === 'Escape') {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation + mailto: Action
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');
    const feedback = document.getElementById('form-feedback');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function clearErrors() {
      if (errorName) errorName.textContent = '';
      if (errorEmail) errorEmail.textContent = '';
      if (errorMessage) errorMessage.textContent = '';
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const nameVal = (nameInput?.value || '').trim();
      const emailVal = (emailInput?.value || '').trim();
      const messageVal = (messageInput?.value || '').trim();

      let valid = true;

      if (nameVal.length < 2) {
        if (errorName) errorName.textContent = 'Please enter your name (at least 2 characters).';
        valid = false;
      }
      if (!emailRegex.test(emailVal)) {
        if (errorEmail) errorEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (messageVal.length < 10) {
        if (errorMessage) errorMessage.textContent = 'Please enter a message of at least 10 characters.';
        valid = false;
      }

      if (!valid) {
        if (feedback) feedback.hidden = true;
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
      const body = encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`);
      window.location.href = `mailto:tsanusha27@gmail.com?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.textContent =
          'Thank you! Your email client is opening with your message pre-filled to tsanusha27@gmail.com.';
        feedback.hidden = false;
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderIcons();
    initThemeToggle();
    initMobileNav();
    initScrollFeatures();
    initRevealAndCounters();
    initTypingRoles();
    initHeroCanvas();
    initOptionalMediaChecks();
    initProjectFilters();
    initProjectsInteractive();
    initContactForm();
  });
})();
