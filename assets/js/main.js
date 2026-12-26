/**
 * RadTome GitHub Pages Portal — Interactive Engine
 * Optimized 30fps Tron Perspective Grid (gradient caching, hidden-tab pause,
 * live reduced-motion tracking), terminal tabs, filters, media switcher, and
 * accessible navigation controls.
 */

(function () {
  'use strict';

  function listenMediaQuery(mq, handler) {
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }

  // --- 1. Optimized Tron Perspective Grid ---
  function initTronCanvas() {
    const canvas = document.getElementById('tron-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const TARGET_FPS = 30;
    const FRAME_MS = 1000 / TARGET_FPS;
    const floorRungs = 22;
    const ceilRungs = 12;
    const numCols = 30;
    const powerExp = 2.4;
    const speed = 0.0032;

    let width = 0;
    let height = 0;
    let animId = null;
    let lastFrameTime = 0;
    let lastTickTime = performance.now();
    let offset = 0;
    let staticRendered = false;
    let isTabActive = !document.hidden;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    // Gradient cache rebuilt only on resize or >1px vanishing-point shift
    let cachedVpX = NaN;
    let cachedVpY = NaN;
    let glowGrad = null;
    let floorGrads = [];
    let colXBottoms = [];
    let ceilXTops = [];

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    const stars = Array.from({ length: 32 }, () => ({
      xRatio: Math.random(),
      yRatio: Math.random() * 0.46,
      radius: 0.6 + Math.random() * 1.2,
      twinkleSpeed: 0.4 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
    }));

    function rebuildCaches(vpX, horizonY) {
      cachedVpX = vpX;
      cachedVpY = horizonY;

      glowGrad = ctx.createLinearGradient(0, horizonY - 40, 0, horizonY + 40);
      glowGrad.addColorStop(0, 'rgba(255, 95, 31, 0)');
      glowGrad.addColorStop(0.5, 'rgba(255, 176, 32, 0.14)');
      glowGrad.addColorStop(1, 'rgba(255, 95, 31, 0)');

      floorGrads = [];
      colXBottoms = [];
      ceilXTops = [];

      for (let c = -numCols / 2; c <= numCols / 2; c++) {
        const xBottom = vpX + c * (width / (numCols * 0.35));
        const g = ctx.createLinearGradient(vpX, horizonY, xBottom, height);
        g.addColorStop(0, 'rgba(255, 176, 32, 0.04)');
        g.addColorStop(0.5, 'rgba(255, 95, 31, 0.24)');
        g.addColorStop(1, 'rgba(255, 69, 0, 0.48)');
        colXBottoms.push(xBottom);
        floorGrads.push(g);
      }

      for (let c = -numCols / 2; c <= numCols / 2; c += 2) {
        ceilXTops.push(vpX + c * (width / (numCols * 0.42)));
      }
    }

    function resize() {
      // Cap DPR at 1 for low GPU cost on soft ambient background art
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      cachedVpX = NaN;
      staticRendered = false;
      schedule();
    }

    function render(now) {
      animId = null;

      if (!isTabActive) return;

      const isStatic = prefersReducedMotion;
      if (!isStatic && now - lastFrameTime < FRAME_MS) {
        schedule();
        return;
      }

      const dt = Math.min((now - lastTickTime) / 16.667, 4);
      lastTickTime = now;
      lastFrameTime = now;

      if (isStatic) {
        mouseX = 0;
        mouseY = 0;
      } else {
        mouseX += (targetMouseX - mouseX) * 0.06;
        mouseY += (targetMouseY - mouseY) * 0.06;
        offset = (offset + speed * dt) % 1;
      }

      const vpX = Math.round(width * 0.5 + mouseX);
      const horizonY = Math.round(height * 0.52 + mouseY);

      if (Math.abs(vpX - cachedVpX) > 1 || Math.abs(horizonY - cachedVpY) > 1) {
        rebuildCaches(vpX, horizonY);
      }

      ctx.fillStyle = '#06070a';
      ctx.fillRect(0, 0, width, height);

      // Subtle upper-sky stars
      const t = now * 0.001;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = s.xRatio * width + mouseX * 0.2;
        const sy = s.yRatio * height + mouseY * 0.15;
        const alpha = isStatic ? 0.35 : 0.22 + 0.32 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.fillStyle = `rgba(255, 224, 184, ${Math.max(0.08, alpha)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Horizon amber glow band
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, horizonY - 40, width, 80);

      // Floor transversals
      for (let i = 0; i < floorRungs; i++) {
        const rawZ = (i + offset) / floorRungs;
        const z = Math.pow(rawZ, powerExp);
        const y = horizonY + z * (height - horizonY);
        const alpha = Math.min(0.45, Math.pow(rawZ, 1.3) * 0.48);

        ctx.strokeStyle = `rgba(255, 118, 0, ${alpha})`;
        ctx.lineWidth = 0.6 + z * 1.1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Floor longitudinals
      for (let i = 0; i < colXBottoms.length; i++) {
        ctx.strokeStyle = floorGrads[i];
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(colXBottoms[i], height);
        ctx.stroke();
      }

      // Subtle ceiling grid
      for (let j = 0; j < ceilRungs; j++) {
        const rawZ = (j + (1 - offset)) / ceilRungs;
        const z = Math.pow(rawZ, 2.7);
        const y = horizonY - z * horizonY;
        const alpha = Math.min(0.18, Math.pow(rawZ, 1.4) * 0.18);

        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i < ceilXTops.length; i++) {
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(ceilXTops[i], 0);
        ctx.stroke();
      }

      // Crisp horizon line
      ctx.strokeStyle = 'rgba(255, 176, 32, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(width, horizonY);
      ctx.stroke();

      if (isStatic) {
        staticRendered = true;
      } else {
        schedule();
      }
    }

    function schedule() {
      if (animId === null && isTabActive && !(prefersReducedMotion && staticRendered)) {
        animId = requestAnimationFrame(render);
      }
    }

    window.addEventListener(
      'mousemove',
      (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 48;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 24;
      },
      { passive: true }
    );

    window.addEventListener('resize', resize, { passive: true });

    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        lastTickTime = performance.now();
        schedule();
      } else if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    });

    listenMediaQuery(motionQuery, (e) => {
      prefersReducedMotion = e.matches;
      staticRendered = false;
      lastTickTime = performance.now();
      schedule();
    });

    resize();
  }

  // --- 2. Interactive Hero Terminal Tabs ---
  function initTerminalTabs() {
    const tabs = document.querySelectorAll('[data-term-tab]');
    const panels = document.querySelectorAll('.term-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetKey = tab.getAttribute('data-term-tab');
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((panel) => {
          const match = panel.id === 'panel-' + targetKey;
          panel.hidden = !match;
        });
      });
    });
  }

  // --- 3. Shipped Systems Category Filter ---
  function initProjectFilters() {
    const buttons = document.querySelectorAll('[data-project-filter]');
    const cards = document.querySelectorAll('.project-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const categories = (card.getAttribute('data-category') || '').split(/\s+/);
          card.hidden = filter !== 'all' && !categories.includes(filter);
        });
      });
    });
  }

  // --- 4. Project Screenshot / Architecture Schematic Switcher ---
  function initMediaSwitchers() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card) => {
      const img = card.querySelector('.card-img');
      const indexBadge = card.querySelector('[data-media-index]');
      const toggleButtons = card.querySelectorAll('[data-media-mode]');
      if (!img || !toggleButtons.length) return;

      toggleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-media-mode');
          const nextSrc = img.getAttribute(mode === 'schem' ? 'data-schem-src' : 'data-shot-src');
          const nextAlt = img.getAttribute(mode === 'schem' ? 'data-schem-alt' : 'data-shot-alt');
          if (!nextSrc) return;

          img.setAttribute('src', nextSrc);
          if (nextAlt) img.setAttribute('alt', nextAlt);
          if (indexBadge) indexBadge.textContent = mode === 'schem' ? '02/02' : '01/02';

          toggleButtons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
        });
      });
    });
  }

  // --- 5. Codex Articles Topic Filter ---
  function initCodexFilters() {
    const buttons = document.querySelectorAll('[data-codex-filter]');
    const items = document.querySelectorAll('.codex-item');
    const countEl = document.getElementById('codex-count');
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-codex-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let visible = 0;
        items.forEach((item) => {
          const categories = (item.getAttribute('data-codex-cat') || '').split(/\s+/);
          const show = filter === 'all' || categories.includes(filter);
          item.hidden = !show;
          if (show) visible++;
        });

        if (countEl) countEl.textContent = String(visible);
      });
    });
  }

  // --- 6. Mobile Navigation Drawer ---
  function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
    };

    toggleBtn.addEventListener('click', () => {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  // --- 7. CRT Scanline Toggle (Persisted) ---
  function initCrtToggle() {
    const toggleBtn = document.getElementById('toggle-crt-btn');
    const overlay = document.getElementById('crt-overlay');
    if (!toggleBtn || !overlay) return;

    let saved = null;
    try {
      saved = localStorage.getItem('radtome_crt_enabled');
    } catch (_) {
      saved = null;
    }

    if (saved === 'false') {
      overlay.classList.add('disabled');
      toggleBtn.setAttribute('aria-pressed', 'false');
    }

    toggleBtn.addEventListener('click', () => {
      const isDisabled = overlay.classList.toggle('disabled');
      toggleBtn.setAttribute('aria-pressed', String(!isDisabled));
      try {
        localStorage.setItem('radtome_crt_enabled', String(!isDisabled));
      } catch (_) {
        // ignore storage quota / privacy mode errors
      }
    });
  }

  // --- 8. Live UTC Telemetry Clock ---
  function initTelemetryClock() {
    const clockEl = document.getElementById('telemetry-clock');
    if (!clockEl) return;

    const update = () => {
      const iso = new Date().toISOString();
      clockEl.textContent = iso.slice(0, 10) + ' ' + iso.slice(11, 19) + ' UTC';
    };

    update();
    setInterval(update, 1000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTronCanvas();
    initTerminalTabs();
    initProjectFilters();
    initMediaSwitchers();
    initCodexFilters();
    initMobileNav();
    initCrtToggle();
    initTelemetryClock();
  });
})();
