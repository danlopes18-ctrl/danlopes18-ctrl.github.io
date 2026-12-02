/**
 * KRONOS // ZERO-1 — Flagship Choreography, Procedural Tourbillon Preview,
 * Spotlight Bento, ScrollTrigger Architecture & Interactive Allocation Modal.
 */
(function initKronosFlagship() {
  'use strict';

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function smoothstep(edge0, edge1, x) {
    if (edge0 === edge1) return x < edge0 ? 0 : 1;
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function bandAlpha(p, inStart, inEnd, outStart, outEnd) {
    const enter = smoothstep(inStart, inEnd, p);
    const leave = 1 - smoothstep(outStart, outEnd, p);
    return clamp(enter * leave, 0, 1);
  }

  /* ------------------------------------------------------------------------
     Procedural Luxury Titanium Tourbillon Fallback (active when manifest.ready === false)
     Automatically replaced by real Google Flow WebP frames once extract_frames.mjs runs.
     ------------------------------------------------------------------------ */
  function drawGear(ctx, x, y, outerR, innerR, teeth, rotation, strokeColor, fillColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    const step = (Math.PI * 2) / (teeth * 2);
    for (let i = 0; i < teeth * 2; i += 1) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = i * step;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fillColor) {
      ctx.fillStyle = fillColor;
      ctx.fill();
    }
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Inner spokes
    ctx.beginPath();
    ctx.arc(0, 0, innerR * 0.72, 0, Math.PI * 2);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let s = 0; s < 5; s += 1) {
      const a = (s * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (innerR * 0.22), Math.sin(a) * (innerR * 0.22));
      ctx.lineTo(Math.cos(a) * (innerR * 0.72), Math.sin(a) * (innerR * 0.72));
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderTourbillonFallback(ctx, width, height, progress) {
    const isMobile = width <= 768;

    // Pure studio obsidian background
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, width, height);

    // Subtle shift right on wide desktop during Act I so watch never crowds left headline
    const actOneShift = isMobile ? 0 : (1 - smoothstep(0.0, 0.24, progress)) * width * 0.085;
    const cx = width * 0.5 + actOneShift;
    const cy = isMobile ? height * 0.56 : height * 0.5;

    // Smooth deconstruction explode (Act II) + camera dive into tourbillon (Act III)
    const explode = Math.sin(smoothstep(0.14, 0.64, progress) * Math.PI);
    const dive = smoothstep(0.58, 0.96, progress);
    const baseRadius = Math.min(width, height) * (isMobile ? 0.27 : 0.29);
    const scale = 1 + dive * 0.88 - explode * 0.04;

    // Warm obsidian-copper rim glow
    const glowGrad = ctx.createRadialGradient(
      cx,
      cy,
      baseRadius * 0.1,
      cx,
      cy,
      baseRadius * (2.15 + dive * 0.6)
    );
    glowGrad.addColorStop(0, `rgba(212, 163, 115, ${(0.16 + dive * 0.12).toFixed(3)})`);
    glowGrad.addColorStop(0.42, 'rgba(130, 88, 56, 0.065)');
    glowGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Axial parallax separation simulating exploded mechanical layers
    const layerSpread = explode * baseRadius * 0.28;

    // Layer 1: Outer Grade-5 Titanium Monobloc Case & Lugs
    ctx.save();
    ctx.translate(0, layerSpread * 0.42);
    const caseGrad = ctx.createLinearGradient(-baseRadius, -baseRadius, baseRadius, baseRadius);
    caseGrad.addColorStop(0, '#3a3b44');
    caseGrad.addColorStop(0.45, '#191a21');
    caseGrad.addColorStop(0.75, '#2b2930');
    caseGrad.addColorStop(1, '#101016');

    // Architectural lugs
    ctx.strokeStyle = 'rgba(212, 163, 115, 0.22)';
    ctx.fillStyle = '#101117';
    ctx.lineWidth = 1.4;
    const lugW = baseRadius * 0.46;
    const lugH = baseRadius * 0.32;
    ctx.beginPath();
    ctx.roundRect(-lugW, -baseRadius * 1.18, lugW * 2, lugH, 10);
    ctx.roundRect(-lugW, baseRadius * 0.86, lugW * 2, lugH, 10);
    ctx.fill();
    ctx.stroke();

    // Titanium outer bezel ring
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius * 1.04, 0, Math.PI * 2);
    ctx.fillStyle = caseGrad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(232, 193, 151, 0.34)';
    ctx.stroke();

    // Inner obsidian void cavity
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius * 0.88, 0, Math.PI * 2);
    ctx.fillStyle = '#060609';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)';
    ctx.stroke();

    // 60 hairline minute ticks + 12 copper hour batons
    for (let i = 0; i < 60; i += 1) {
      const angle = (i * Math.PI * 2) / 60 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const rInner = baseRadius * (isHour ? 0.77 : 0.835);
      const rOuter = baseRadius * 0.875;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * rInner, Math.sin(angle) * rInner);
      ctx.lineTo(Math.cos(angle) * rOuter, Math.sin(angle) * rOuter);
      ctx.strokeStyle = isHour ? 'rgba(232, 193, 151, 0.82)' : 'rgba(244, 241, 234, 0.24)';
      ctx.lineWidth = isHour ? 2.1 : 0.9;
      ctx.stroke();
    }
    ctx.restore();

    // Layer 2: Twin-Barrel Openworked Gear Train
    ctx.save();
    ctx.translate(0, layerSpread * 0.14);
    const spin = progress * Math.PI * 4.5;
    drawGear(
      ctx,
      -baseRadius * 0.3,
      -baseRadius * 0.26,
      baseRadius * 0.29,
      baseRadius * 0.24,
      24,
      spin * 0.65,
      'rgba(212, 163, 115, 0.55)',
      'rgba(18, 16, 20, 0.85)'
    );
    drawGear(
      ctx,
      baseRadius * 0.3,
      -baseRadius * 0.24,
      baseRadius * 0.25,
      baseRadius * 0.2,
      20,
      -spin * 0.82,
      'rgba(232, 193, 151, 0.45)',
      'rgba(15, 15, 20, 0.82)'
    );

    // Skeleton titanium X-bridge
    ctx.strokeStyle = 'rgba(244, 241, 234, 0.26)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-baseRadius * 0.64, -baseRadius * 0.46);
    ctx.lineTo(baseRadius * 0.64, baseRadius * 0.46);
    ctx.moveTo(baseRadius * 0.64, -baseRadius * 0.46);
    ctx.lineTo(-baseRadius * 0.64, baseRadius * 0.46);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(212, 163, 115, 0.45)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();

    // Layer 3: Flying Tourbillon 60-Second Carriage (Centerpiece Focus)
    const tourbY = baseRadius * 0.18 * (1 - dive);
    ctx.save();
    ctx.translate(0, tourbY - layerSpread * 0.18);

    // Outer carriage aperture ring
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius * 0.36, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(7, 7, 11, 0.9)';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(232, 193, 151, 0.78)';
    ctx.stroke();

    // Rotating escapement wheel + balance ring
    drawGear(
      ctx,
      0,
      0,
      baseRadius * 0.31,
      baseRadius * 0.26,
      28,
      spin * 1.4,
      'rgba(212, 163, 115, 0.88)',
      'rgba(12, 10, 12, 0.5)'
    );

    // Three-arm cantilevered tourbillon cage
    ctx.save();
    ctx.rotate(-spin * 2.1);
    ctx.strokeStyle = '#E8C197';
    ctx.lineWidth = 2.2;
    for (let arm = 0; arm < 3; arm += 1) {
      const a = (arm * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * baseRadius * 0.33, Math.sin(a) * baseRadius * 0.33);
      ctx.stroke();
    }
    // Balance screw weights
    for (let wIdx = 0; wIdx < 6; wIdx += 1) {
      const a = (wIdx * Math.PI * 2) / 6;
      ctx.beginPath();
      ctx.arc(
        Math.cos(a) * baseRadius * 0.22,
        Math.sin(a) * baseRadius * 0.22,
        2.6,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = '#F4F1EA';
      ctx.fill();
    }
    ctx.restore();

    // Hairspring spiral pulse
    ctx.beginPath();
    const spiralTurns = 3.2;
    for (let t = 0; t <= 90; t += 1) {
      const frac = t / 90;
      const a = frac * Math.PI * 2 * spiralTurns + spin * 0.6;
      const r = frac * baseRadius * 0.14;
      const sx = Math.cos(a) * r;
      const sy = Math.sin(a) * r;
      if (t === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = 'rgba(232, 193, 151, 0.62)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Synthetic Ruby Jewel Heart
    const rubyGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, baseRadius * 0.065);
    rubyGrad.addColorStop(0, '#ff7b89');
    rubyGrad.addColorStop(0.55, '#a82438');
    rubyGrad.addColorStop(1, '#4b0d17');
    ctx.beginPath();
    ctx.arc(0, 0, baseRadius * 0.06, 0, Math.PI * 2);
    ctx.fillStyle = rubyGrad;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#E8C197';
    ctx.stroke();
    ctx.restore();

    // Layer 4: Skeleton Hands (fade cleanly during Act III tourbillon dive)
    const handsAlpha = 1 - smoothstep(0.52, 0.72, progress);
    if (handsAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = handsAlpha;
      ctx.translate(0, -layerSpread * 0.34);

      // Hour hand
      ctx.save();
      ctx.rotate(-0.68 + progress * 0.45);
      ctx.beginPath();
      ctx.moveTo(-4, 12);
      ctx.lineTo(0, -baseRadius * 0.48);
      ctx.lineTo(4, 12);
      ctx.closePath();
      ctx.fillStyle = '#F4F1EA';
      ctx.fill();
      ctx.restore();

      // Minute hand
      ctx.save();
      ctx.rotate(0.76 + progress * 1.4);
      ctx.beginPath();
      ctx.moveTo(-3, 14);
      ctx.lineTo(0, -baseRadius * 0.72);
      ctx.lineTo(3, 14);
      ctx.closePath();
      ctx.fillStyle = '#E8C197';
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    // Layer 5: Floating Domed Box Sapphire Reflection Arc
    ctx.save();
    ctx.translate(0, -layerSpread * 0.72);
    const domeAlpha = (1 - dive * 0.85) * 0.55;
    if (domeAlpha > 0.01) {
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.92, -Math.PI * 0.82, -Math.PI * 0.16);
      ctx.strokeStyle = `rgba(244, 241, 234, ${(domeAlpha * 0.5).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.96, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(212, 163, 115, ${(domeAlpha * 0.32).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     DOM Elements & Choreography Controller
     ------------------------------------------------------------------------ */
  function boot() {
    const header = document.getElementById('site-header');
    const actOne = document.getElementById('act-one');
    const actThree = document.getElementById('act-three');
    const scrollCue = document.getElementById('scroll-cue');
    const card01 = document.getElementById('card-01');
    const card02 = document.getElementById('card-02');
    const card03 = document.getElementById('card-03');

    const hudDepth = document.getElementById('hud-depth');
    const hudFill = document.getElementById('hud-progress-fill');
    const hudPct = document.getElementById('hud-percent');
    const hudModeBadge = document.getElementById('hud-mode-badge');

    function setCardState(el, alpha, progress, centerP) {
      if (!el) return;
      const isMobile = window.innerWidth <= 768;
      const offset = (centerP - progress) * 140;
      const clampedOffset = clamp(offset, -22, 22);
      el.style.opacity = alpha.toFixed(3);
      if (isMobile) {
        el.style.transform = `translate3d(0, ${clampedOffset.toFixed(1)}px, 0)`;
      } else {
        el.style.transform = `translate3d(0, calc(-50% + ${clampedOffset.toFixed(1)}px), 0)`;
      }
      el.style.visibility = alpha > 0.01 ? 'visible' : 'hidden';
    }

    function updateChoreography(progress) {
      const p = clamp(progress, 0, 1);

      // Act I (0% - 18%): visible immediately at 0%, gracefully exits before Act II
      const actOneAlpha = 1 - smoothstep(0.11, 0.19, p);
      if (actOne) {
        const lift = smoothstep(0.08, 0.19, p) * -22;
        actOne.style.opacity = actOneAlpha.toFixed(3);
        actOne.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0)`;
        actOne.style.visibility = actOneAlpha > 0.01 ? 'visible' : 'hidden';
      }

      // Isolated bottom-right Scroll Cue fades swiftly once user begins scrubbing
      const cueAlpha = 1 - smoothstep(0.05, 0.14, p);
      if (scrollCue) {
        scrollCue.style.opacity = cueAlpha.toFixed(3);
        scrollCue.style.transform = `translate3d(0, ${(smoothstep(0.05, 0.14, p) * 10).toFixed(1)}px, 0)`;
        scrollCue.style.visibility = cueAlpha > 0.01 ? 'visible' : 'hidden';
      }

      // Act II (20% - 58%): 3 non-overlapping editorial cards on alternating side margins
      setCardState(card01, bandAlpha(p, 0.2, 0.24, 0.3, 0.33), p, 0.27);
      setCardState(card02, bandAlpha(p, 0.34, 0.38, 0.44, 0.47), p, 0.41);
      setCardState(card03, bandAlpha(p, 0.48, 0.52, 0.56, 0.59), p, 0.54);

      // Act III (62% - 92%): Center/lower climax during tourbillon dive
      const actThreeAlpha = bandAlpha(p, 0.62, 0.69, 0.88, 0.96);
      if (actThree) {
        const enterY = (1 - smoothstep(0.62, 0.72, p)) * 22;
        actThree.style.opacity = actThreeAlpha.toFixed(3);
        actThree.style.transform = `translate3d(-50%, ${enterY.toFixed(1)}px, 0)`;
        actThree.style.visibility = actThreeAlpha > 0.01 ? 'visible' : 'hidden';
        actThree.classList.toggle('is-interactive', actThreeAlpha > 0.35);
      }

      // Live Telemetry HUD: DEPTH 0.0mm -> 14.8mm | progress bar 00% -> 100%
      if (hudDepth) {
        hudDepth.textContent = `${(p * 14.8).toFixed(1)}mm`;
      }
      if (hudFill) {
        hudFill.style.width = `${(p * 100).toFixed(1)}%`;
      }
      if (hudPct) {
        hudPct.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;
      }
    }

    // Boot CineScroll Engine
    let engine = null;
    if (window.CineScrollEngine) {
      engine = window.CineScrollEngine.create({
        canvas: '#cinema-canvas',
        trigger: '#caliber',
        manifest: window.CINESCROLL_MANIFEST,
        basePath: './frames',
        mobileBreakpoint: 768,
        maxDpr: 1.5,
        stride: 4,
        concurrency: 6,
        scrubSmoothing: 0.45,
        backgroundColor: '#050507',
        reducedMotionProgress: 0.14,
        fallbackRenderer: renderTourbillonFallback,
        onProgress: (progress) => {
          updateChoreography(progress);
        },
        onPhaseChange: ({ hasRealFrames }) => {
          if (hudModeBadge) {
            hudModeBadge.hidden = Boolean(hasRealFrames);
          }
        },
      });
    }

    // Initial UI state at scroll 0
    updateChoreography(engine ? engine.getProgress() : 0);

    // Header scroll polish
    function syncHeader() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });

    // Smooth anchor links via Lenis/Engine when available
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        if (engine) {
          engine.scrollTo(target, { offset: -68, duration: 0.9 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Bento Grid Cursor Spotlight
    const bentoCards = document.querySelectorAll('.bento-card');
    bentoCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);
      });
    });

    // 4-Pillar Architecture Entrance Micro-Animations (ScrollTrigger + IO fallback)
    const pillars = Array.from(document.querySelectorAll('[data-pillar]'));
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && pillars.length > 0) {
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.fromTo(
          pillars,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            onComplete: () => {
              window.gsap.set(pillars, { clearProps: 'opacity,transform' });
            },
            scrollTrigger: {
              trigger: '#pillars-grid',
              start: 'top 92%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
        window.addEventListener('load', () => {
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
      } else if ('IntersectionObserver' in window) {
        pillars.forEach((el) => el.classList.add('will-reveal'));
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.18 }
        );
        pillars.forEach((el, idx) => {
          el.style.transitionDelay = `${idx * 70}ms`;
          observer.observe(el);
        });
      }
    }

    // Interactive Modal: Reserve Edition #001/050
    const modal = document.getElementById('reserve-modal');
    const modalClose = document.getElementById('modal-close');
    const formView = document.getElementById('reserve-form-view');
    const confirmView = document.getElementById('reserve-confirm-view');
    const form = document.getElementById('reserve-form');
    const errorEl = document.getElementById('reserve-error');
    const confirmDone = document.getElementById('confirm-done');

    const inputEdition = document.getElementById('reserve-edition');
    const inputFinish = document.getElementById('reserve-finish');
    const inputName = document.getElementById('reserve-name');
    const inputEmail = document.getElementById('reserve-email');

    const confirmSummary = document.getElementById('confirm-summary');
    const confirmRef = document.getElementById('confirm-ref');
    const confirmEdition = document.getElementById('confirm-edition');
    const confirmFinish = document.getElementById('confirm-finish');

    const FOCUSABLE_SELECTOR =
      'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    let lastFocused = null;

    function getBackgroundElements() {
      return Array.from(document.body.children).filter(
        (el) => el !== modal && el.tagName !== 'SCRIPT'
      );
    }

    function setBackgroundInert(isInert) {
      getBackgroundElements().forEach((el) => {
        if ('inert' in el) {
          el.inert = isInert;
        }
        if (isInert) {
          el.setAttribute('aria-hidden', 'true');
        } else {
          el.removeAttribute('aria-hidden');
        }
      });
    }

    function getModalFocusables() {
      if (!modal) return [];
      return Array.from(modal.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => !el.closest('[hidden]') && el.getClientRects().length > 0
      );
    }

    function openModal() {
      if (!modal) return;
      lastFocused = document.activeElement;
      if (formView) formView.hidden = false;
      if (confirmView) confirmView.hidden = true;
      if (errorEl) errorEl.hidden = true;
      modal.hidden = false;
      document.body.classList.add('modal-open');
      setBackgroundInert(true);
      const firstTarget = inputEdition || modalClose;
      if (firstTarget && typeof firstTarget.focus === 'function') {
        firstTarget.focus();
      }
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      setBackgroundInert(false);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.querySelectorAll('[data-open-reserve]').forEach((btn) => {
      btn.addEventListener('click', openModal);
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (confirmDone) confirmDone.addEventListener('click', closeModal);

    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (!modal || modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusables = getModalFocusables();
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !modal.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !modal.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = (inputName ? inputName.value : '').trim();
        const email = (inputEmail ? inputEmail.value : '').trim();
        const edition = inputEdition ? inputEdition.value : '#001/050';
        const finish = inputFinish ? inputFinish.value : 'Obsidian Copper PVD';

        if (name.length < 2) {
          if (errorEl) {
            errorEl.textContent = 'Please enter your name to generate the private dossier preview.';
            errorEl.hidden = false;
          }
          if (inputName) inputName.focus();
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (errorEl) {
            errorEl.textContent = 'Please enter a valid email address for the dossier preview.';
            errorEl.hidden = false;
          }
          if (inputEmail) inputEmail.focus();
          return;
        }

        if (errorEl) errorEl.hidden = true;
        const serialNum = edition.replace(/[^0-9]/g, '').slice(0, 3) || '001';
        const refCode = `KRZ-2026-${serialNum}`;

        if (confirmRef) confirmRef.textContent = refCode;
        if (confirmEdition) confirmEdition.textContent = edition;
        if (confirmFinish) confirmFinish.textContent = finish;
        if (confirmSummary) {
          confirmSummary.textContent = `Prepared for ${name} (${email}). A Geneva horology specialist would confirm your private titanium allocation within 24 hours.`;
        }
        if (formView) formView.hidden = true;
        if (confirmView) confirmView.hidden = false;
        form.reset();
        if (confirmDone && typeof confirmDone.focus === 'function') {
          confirmDone.focus();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
