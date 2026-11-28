/**
 * ELON CineScroll Engine v1.0.0
 * High-performance scroll-driven cinema renderer with 2-phase progressive WebP
 * loading, object-fit: cover canvas geometry, DPR cap (<= 1.5), GSAP 3 +
 * ScrollTrigger + Lenis integration, and resilient native scroll fallback.
 */
(function initCineScrollUMD(globalScope) {
  'use strict';

  const DEFAULT_OPTIONS = {
    canvas: null,
    trigger: null,
    manifest: null,
    basePath: './frames',
    mobileBreakpoint: 768,
    maxDpr: 1.5,
    stride: 4,
    concurrency: 6,
    scrubSmoothing: 0.45,
    useLenis: true,
    backgroundColor: '#050507',
    reducedMotionProgress: 0.12,
    onProgress: null,
    onPhaseChange: null,
    fallbackRenderer: null,
  };

  function clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }

  function resolveEl(target) {
    if (!target) return null;
    if (typeof target === 'string') return document.querySelector(target);
    return target;
  }

  function padIndex(oneBasedIndex, padLength) {
    return String(oneBasedIndex).padStart(padLength || 4, '0');
  }

  function joinPath(base, leaf) {
    const cleanBase = String(base || '').replace(/\/+$/, '');
    const cleanLeaf = String(leaf || '').replace(/^\/+/, '');
    return cleanBase ? `${cleanBase}/${cleanLeaf}` : cleanLeaf;
  }

  function drawCover(ctx, img, viewWidth, viewHeight) {
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    if (!imgW || !imgH || !viewWidth || !viewHeight) return;

    const imgRatio = imgW / imgH;
    const viewRatio = viewWidth / viewHeight;

    let drawW = viewWidth;
    let drawH = viewHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (viewRatio > imgRatio) {
      drawW = viewWidth;
      drawH = viewWidth / imgRatio;
      offsetY = (viewHeight - drawH) * 0.5;
    } else {
      drawH = viewHeight;
      drawW = viewHeight * imgRatio;
      offsetX = (viewWidth - drawW) * 0.5;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }

  function buildFrameUrl(basePath, manifest, mode, zeroBasedIndex) {
    const cfg = manifest && manifest[mode] ? manifest[mode] : {};
    const dir = cfg.dir || mode;
    const prefix = cfg.prefix || 'f-';
    const ext = cfg.ext || '.webp';
    const pad = manifest && manifest.pad ? manifest.pad : 4;
    const filename = `${prefix}${padIndex(zeroBasedIndex + 1, pad)}${ext}`;
    return joinPath(basePath, `${dir}/${filename}`);
  }

  function createEngine(userOptions) {
    const opts = Object.assign({}, DEFAULT_OPTIONS, userOptions || {});
    const canvas = resolveEl(opts.canvas);
    const trigger = resolveEl(opts.trigger);

    if (!canvas) {
      throw new Error('[CineScrollEngine] Missing required canvas element.');
    }
    if (!trigger) {
      throw new Error('[CineScrollEngine] Missing required trigger element.');
    }

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    const manifest = opts.manifest || globalScope.CINESCROLL_MANIFEST || {
      ready: false,
      desktopCount: 0,
      mobileCount: 0,
    };

    const reducedMotionQuery =
      typeof globalScope.matchMedia === 'function'
        ? globalScope.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    let reducedMotion = Boolean(reducedMotionQuery.matches);
    let destroyed = false;
    let mode = detectMode();
    let totalFrames = getFrameCountForMode(mode);
    let hasRealFrames = Boolean(manifest.ready && totalFrames > 0);

    let frames = new Array(totalFrames).fill(null);
    let loadedCount = 0;
    let posterImg = null;
    let loadSessionId = 0;

    let cssWidth = 1;
    let cssHeight = 1;
    let currentDpr = 1;

    let targetProgress = 0;
    let renderedProgress = 0;
    let lastDrawSignature = '';
    let rafId = 0;
    let resizeTimer = 0;

    let lenisInstance = null;
    let gsapScrollTrigger = null;
    let gsapTickerFn = null;
    let usingGsap = false;
    let nativeScrollBound = false;

    function detectMode() {
      const w = globalScope.innerWidth || document.documentElement.clientWidth || 1280;
      return w <= opts.mobileBreakpoint ? 'mobile' : 'desktop';
    }

    function getFrameCountForMode(targetMode) {
      if (!manifest || !manifest.ready) return 0;
      const count = targetMode === 'mobile' ? manifest.mobileCount : manifest.desktopCount;
      return Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
    }

    function emitPhase(phase, loaded, total) {
      if (typeof opts.onPhaseChange === 'function') {
        opts.onPhaseChange({
          phase,
          loaded,
          total,
          percent: total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 100,
          mode,
          hasRealFrames,
        });
      }
    }

    function emitProgress(progress) {
      if (typeof opts.onProgress !== 'function') return;
      const count = hasRealFrames ? totalFrames : 144;
      const frameIdx =
        count > 1 ? Math.round(clamp(progress, 0, 1) * (count - 1)) : 0;
      opts.onProgress(clamp(progress, 0, 1), frameIdx, count);
    }

    function sizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      cssWidth = Math.max(1, Math.round(rect.width || globalScope.innerWidth || 1280));
      cssHeight = Math.max(1, Math.round(rect.height || globalScope.innerHeight || 720));
      currentDpr = Math.min(globalScope.devicePixelRatio || 1, opts.maxDpr);

      const pixelW = Math.max(1, Math.round(cssWidth * currentDpr));
      const pixelH = Math.max(1, Math.round(cssHeight * currentDpr));

      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
        lastDrawSignature = '';
      }
      ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }

    function findNearestLoadedFrame(targetIndex) {
      if (!totalFrames) return null;
      const clampedIdx = clamp(targetIndex, 0, totalFrames - 1);
      if (frames[clampedIdx]) return { img: frames[clampedIdx], idx: clampedIdx };

      for (let offset = 1; offset < totalFrames; offset += 1) {
        const left = clampedIdx - offset;
        if (left >= 0 && frames[left]) return { img: frames[left], idx: left };
        const right = clampedIdx + offset;
        if (right < totalFrames && frames[right]) return { img: frames[right], idx: right };
      }
      return null;
    }

    function render(forceRedraw) {
      if (destroyed) return;
      const effectiveProgress = reducedMotion
        ? clamp(opts.reducedMotionProgress, 0, 1)
        : clamp(renderedProgress, 0, 1);

      if (!hasRealFrames) {
        if (typeof opts.fallbackRenderer === 'function') {
          const sig = `fallback:${effectiveProgress.toFixed(4)}:${cssWidth}x${cssHeight}`;
          if (!forceRedraw && sig === lastDrawSignature) return;
          lastDrawSignature = sig;
          opts.fallbackRenderer(ctx, cssWidth, cssHeight, effectiveProgress, currentDpr);
        } else {
          ctx.fillStyle = opts.backgroundColor;
          ctx.fillRect(0, 0, cssWidth, cssHeight);
        }
        return;
      }

      const desiredIdx =
        totalFrames > 1 ? Math.round(effectiveProgress * (totalFrames - 1)) : 0;
      const hit = findNearestLoadedFrame(desiredIdx);

      if (hit) {
        const sig = `frame:${hit.idx}:${cssWidth}x${cssHeight}`;
        if (!forceRedraw && sig === lastDrawSignature) return;
        lastDrawSignature = sig;
        ctx.fillStyle = opts.backgroundColor;
        ctx.fillRect(0, 0, cssWidth, cssHeight);
        drawCover(ctx, hit.img, cssWidth, cssHeight);
        return;
      }

      if (posterImg) {
        const sig = `poster:${cssWidth}x${cssHeight}`;
        if (!forceRedraw && sig === lastDrawSignature) return;
        lastDrawSignature = sig;
        ctx.fillStyle = opts.backgroundColor;
        ctx.fillRect(0, 0, cssWidth, cssHeight);
        drawCover(ctx, posterImg, cssWidth, cssHeight);
        return;
      }

      ctx.fillStyle = opts.backgroundColor;
      ctx.fillRect(0, 0, cssWidth, cssHeight);
    }

    function loadSingleImage(url, highPriority) {
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        if (highPriority && 'fetchPriority' in img) {
          img.fetchPriority = 'high';
        }
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(
              () => resolve(img),
              () => resolve(img)
            );
          } else {
            resolve(img);
          }
        };
        img.onerror = () => resolve(null);
        img.src = url;
      });
    }

    async function runPool(indices, concurrencyLimit, sessionId, onEachLoaded) {
      let cursor = 0;
      const workerCount = Math.max(1, Math.min(concurrencyLimit, indices.length));

      async function worker() {
        while (cursor < indices.length) {
          if (destroyed || sessionId !== loadSessionId) return;
          const idx = indices[cursor];
          cursor += 1;
          const url = buildFrameUrl(opts.basePath, manifest, mode, idx);
          const img = await loadSingleImage(url, false);
          if (destroyed || sessionId !== loadSessionId) return;
          if (img) {
            frames[idx] = img;
            loadedCount += 1;
          }
          if (onEachLoaded) onEachLoaded(idx, img);
        }
      }

      const workers = [];
      for (let i = 0; i < workerCount; i += 1) {
        workers.push(worker());
      }
      await Promise.all(workers);
    }

    function yieldIdle() {
      return new Promise((resolve) => {
        if (typeof globalScope.requestIdleCallback === 'function') {
          globalScope.requestIdleCallback(() => resolve(), { timeout: 120 });
        } else {
          setTimeout(resolve, 16);
        }
      });
    }

    async function startProgressiveLoad() {
      loadSessionId += 1;
      const sessionId = loadSessionId;
      loadedCount = 0;
      frames = new Array(totalFrames).fill(null);

      if (!hasRealFrames) {
        emitPhase('fallback', 1, 1);
        render(true);
        return;
      }

      // Phase 0 (<300ms): instant poster paint for immediate LCP
      emitPhase('phase0-poster', 0, totalFrames);
      const posterFile = manifest.poster || 'poster.webp';
      const posterUrl = joinPath(opts.basePath, posterFile);
      const loadedPoster = await loadSingleImage(posterUrl, true);
      if (destroyed || sessionId !== loadSessionId) return;
      if (loadedPoster) {
        posterImg = loadedPoster;
        render(true);
      }

      if (reducedMotion) {
        // Under reduced motion, only load the keyframe matching reducedMotionProgress
        const staticIdx =
          totalFrames > 1
            ? Math.round(clamp(opts.reducedMotionProgress, 0, 1) * (totalFrames - 1))
            : 0;
        await runPool([staticIdx], 1, sessionId, () => {
          render(true);
          emitPhase('reduced-motion-ready', 1, 1);
        });
        return;
      }

      // Phase 1 (<0.9s): preload every Nth frame (default stride=4 -> ~25% bytes)
      const stride = Math.max(1, opts.stride || 4);
      const phase1Indices = [];
      const phase2Indices = [];
      const lastIdx = totalFrames - 1;

      for (let i = 0; i < totalFrames; i += 1) {
        if (i === 0 || i === lastIdx || i % stride === 0) {
          phase1Indices.push(i);
        } else {
          phase2Indices.push(i);
        }
      }

      emitPhase('phase1-fast', loadedCount, totalFrames);
      await runPool(phase1Indices, opts.concurrency, sessionId, () => {
        render(false);
        emitPhase('phase1-fast', loadedCount, totalFrames);
      });
      if (destroyed || sessionId !== loadSessionId) return;

      emitPhase('phase1-complete', loadedCount, totalFrames);
      await yieldIdle();
      if (destroyed || sessionId !== loadSessionId) return;

      // Phase 2 (background): remaining 75% with controlled concurrency (6)
      emitPhase('phase2-hd', loadedCount, totalFrames);
      await runPool(phase2Indices, opts.concurrency, sessionId, () => {
        render(false);
        emitPhase('phase2-hd', loadedCount, totalFrames);
      });
      if (destroyed || sessionId !== loadSessionId) return;

      render(true);
      emitPhase('ready', loadedCount, totalFrames);
    }

    function computeNativeProgress() {
      const rect = trigger.getBoundingClientRect();
      const viewportH = globalScope.innerHeight || document.documentElement.clientHeight || 1;
      const scrollable = Math.max(1, rect.height - viewportH);
      return clamp(-rect.top / scrollable, 0, 1);
    }

    function onNativeScroll() {
      targetProgress = computeNativeProgress();
      if (reducedMotion) {
        renderedProgress = targetProgress;
        emitProgress(renderedProgress);
        render(false);
      }
    }

    function startNativeLoop() {
      if (nativeScrollBound) return;
      nativeScrollBound = true;
      globalScope.addEventListener('scroll', onNativeScroll, { passive: true });
      targetProgress = computeNativeProgress();
      renderedProgress = targetProgress;
      emitProgress(renderedProgress);
      render(true);

      const tick = () => {
        if (destroyed || usingGsap) return;
        const delta = targetProgress - renderedProgress;
        if (Math.abs(delta) > 0.00025) {
          renderedProgress += delta * 0.16;
          emitProgress(renderedProgress);
          render(false);
        } else if (renderedProgress !== targetProgress) {
          renderedProgress = targetProgress;
          emitProgress(renderedProgress);
          render(false);
        }
        rafId = globalScope.requestAnimationFrame(tick);
      };
      rafId = globalScope.requestAnimationFrame(tick);
    }

    function setupScrollDriver() {
      const gsapRef = globalScope.gsap;
      const stRef = globalScope.ScrollTrigger;
      const LenisRef = globalScope.Lenis;

      if (gsapRef && stRef) {
        try {
          gsapRef.registerPlugin(stRef);

          if (opts.useLenis && typeof LenisRef === 'function' && !reducedMotion) {
            lenisInstance = new LenisRef({
              duration: 1.05,
              smoothWheel: true,
              wheelMultiplier: 0.92,
              touchMultiplier: 1.15,
            });
            lenisInstance.on('scroll', stRef.update);
            gsapTickerFn = (time) => {
              if (lenisInstance) lenisInstance.raf(time * 1000);
            };
            gsapRef.ticker.add(gsapTickerFn);
            gsapRef.ticker.lagSmoothing(0);
          }

          gsapScrollTrigger = stRef.create({
            trigger,
            start: 'top top',
            end: 'bottom bottom',
            scrub: reducedMotion ? false : opts.scrubSmoothing,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              targetProgress = clamp(self.progress, 0, 1);
              renderedProgress = targetProgress;
              emitProgress(renderedProgress);
              render(false);
            },
          });

          usingGsap = true;
          const initial = clamp(gsapScrollTrigger.progress || 0, 0, 1);
          targetProgress = initial;
          renderedProgress = initial;
          emitProgress(renderedProgress);
          render(true);
          return;
        } catch (_err) {
          // Gracefully fall back to native scroll loop if CDN plugin init fails.
          usingGsap = false;
        }
      }

      startNativeLoop();
    }

    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (destroyed) return;
        sizeCanvas();
        const nextMode = detectMode();
        if (nextMode !== mode) {
          mode = nextMode;
          totalFrames = getFrameCountForMode(mode);
          hasRealFrames = Boolean(manifest.ready && totalFrames > 0);
          startProgressiveLoad();
        } else {
          render(true);
        }
        if (usingGsap && globalScope.ScrollTrigger) {
          globalScope.ScrollTrigger.refresh();
        }
      }, 120);
    }

    function handleReducedMotionChange(event) {
      reducedMotion = Boolean(event.matches);
      if (reducedMotion && lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
      render(true);
    }

    // Boot sequence
    sizeCanvas();
    setupScrollDriver();
    startProgressiveLoad();

    globalScope.addEventListener('resize', handleResize, { passive: true });
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    }

    return {
      getProgress: () => renderedProgress,
      getMode: () => mode,
      isReady: () => hasRealFrames,
      scrollTo: (target, options) => {
        if (lenisInstance) {
          lenisInstance.scrollTo(target, options || { duration: 1.1 });
        } else {
          const el = resolveEl(target);
          if (el && typeof el.scrollIntoView === 'function') {
            el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
          }
        }
      },
      refresh: () => {
        sizeCanvas();
        render(true);
        if (usingGsap && globalScope.ScrollTrigger) {
          globalScope.ScrollTrigger.refresh();
        }
      },
      destroy: () => {
        destroyed = true;
        loadSessionId += 1;
        clearTimeout(resizeTimer);
        if (rafId) globalScope.cancelAnimationFrame(rafId);
        globalScope.removeEventListener('resize', handleResize);
        if (nativeScrollBound) {
          globalScope.removeEventListener('scroll', onNativeScroll);
        }
        if (typeof reducedMotionQuery.removeEventListener === 'function') {
          reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
        }
        if (gsapScrollTrigger) {
          gsapScrollTrigger.kill();
          gsapScrollTrigger = null;
        }
        if (gsapTickerFn && globalScope.gsap) {
          globalScope.gsap.ticker.remove(gsapTickerFn);
          gsapTickerFn = null;
        }
        if (lenisInstance) {
          lenisInstance.destroy();
          lenisInstance = null;
        }
        frames = [];
        posterImg = null;
      },
    };
  }

  const api = {
    version: '1.0.0',
    create: createEngine,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    globalScope.CineScrollEngine = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
