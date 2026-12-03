/* From Ink to Ne Zha: a small slide player for the exported deck.
   Keys: → / Space / click = next step, ← = back, Home / End, F = full screen, N = speaker notes. */
(() => {
  'use strict';
  const stage = document.getElementById('stage');
  const slides = [...stage.querySelectorAll(':scope > section')];
  const counter = document.getElementById('counter');
  const notes = document.getElementById('notes');
  const start = document.getElementById('start');
  let cur = -1, step = 0, started = false;

  /* fragments: indexed ones first (lowest first), then the rest in document order */
  const groups = slides.map(s => {
    const frs = [...s.querySelectorAll('.fragment')];
    const keyed = new Map(); const loose = [];
    frs.forEach(f => { const i = f.dataset.fragmentIndex; if (i !== undefined) { const k = +i; if (!keyed.has(k)) keyed.set(k, []); keyed.get(k).push(f); } else loose.push(f); });
    const out = [...keyed.keys()].sort((a, b) => a - b).map(k => keyed.get(k));
    loose.forEach(f => out.push([f]));
    return out;
  });

  /* clips: each picture with data-video becomes a looping video with the picture as its poster */
  slides.forEach(s => s.querySelectorAll('img[data-video]').forEach(img => {
    const v = document.createElement('video');
    v.src = img.dataset.video; v.poster = img.getAttribute('src');
    v.loop = true; v.playsInline = true; v.preload = 'metadata';
    v.muted = img.dataset.videoSound !== 'on';
    if (img.className) v.className = img.className;
    const st = img.getAttribute('style'); if (st) v.setAttribute('style', st);
    if (img.alt) v.setAttribute('aria-label', img.alt);
    v.dataset.delay = img.dataset.videoDelay || '0';
    v.addEventListener('click', e => { e.stopPropagation(); v.paused ? v.play().catch(() => {}) : v.pause(); });
    img.replaceWith(v);
  }));

  /* pinned children before a slide's first flow child sit behind the flow content, as in the deck */
  slides.forEach(s => { for (const c of s.children) { const cs = getComputedStyle(c); if (cs.position !== 'absolute') break; c.style.zIndex = '-1'; } });

  const timers = [];
  function stopMedia(s) {
    while (timers.length) clearTimeout(timers.pop());
    s.querySelectorAll('video').forEach(v => { v.pause(); try { v.currentTime = 0; } catch (_) {} });
  }
  function startMedia(s) {
    s.querySelectorAll('video').forEach(v => {
      const d = parseFloat(v.dataset.delay) || 0;
      const go = () => v.play().catch(() => {});
      if (d > 0) timers.push(setTimeout(go, d * 1000)); else go();
    });
    s.querySelectorAll('svg').forEach(svg => { if (svg.setCurrentTime) { try { svg.setCurrentTime(0); svg.unpauseAnimations(); } catch (_) {} } });
  }
  function setStep(n, all) {
    const g = groups[cur]; step = all ? g.length : n;
    g.forEach((grp, i) => grp.forEach(f => { f.classList.toggle('visible', i < step); f.classList.toggle('current-fragment', i === step - 1); }));
  }
  function show(i, all) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur && !all) return;
    if (cur >= 0) { stopMedia(slides[cur]); slides[cur].hidden = true; }
    cur = i;
    const s = slides[cur];
    s.hidden = false; s.classList.remove('enter'); void s.offsetWidth; s.classList.add('enter');
    setStep(0, all);
    if (started) startMedia(s);
    counter.textContent = (cur + 1) + ' / ' + slides.length;
    const a = s.querySelector('aside'); notes.textContent = a ? a.textContent : '';
    try { history.replaceState(null, '', '#slide-' + (cur + 1)); } catch (_) {}
    poke();
  }
  function next() { if (step < groups[cur].length) setStep(step + 1); else if (cur < slides.length - 1) show(cur + 1); }
  function prev() { if (step > 0) setStep(step - 1); else if (cur > 0) show(cur - 1, true); }

  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px, ${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  }
  let hideT = 0;
  function poke() { document.body.classList.add('ui'); clearTimeout(hideT); hideT = setTimeout(() => document.body.classList.remove('ui'), 2200); }

  function begin() {
    if (started) return; started = true; start.hidden = true;
    startMedia(slides[cur]); poke();
  }
  start.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('a')) return; begin(); });
  document.addEventListener('click', e => {
    if (!started) { if (!e.target.closest('a')) begin(); return; }
    if (e.target.closest('a, button, video, #notes')) return;
    next();
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (!started && (k === ' ' || k === 'Enter' || k === 'ArrowRight')) { begin(); e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') next();
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') prev();
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1, true);
    else if (k === 'f' || k === 'F') { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen()).catch(() => {}); }
    else if (k === 'n' || k === 'N') document.body.classList.toggle('show-notes');
    else return;
    e.preventDefault();
  });
  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) { begin(); dx < 0 ? next() : prev(); } }, { passive: true });
  document.addEventListener('mousemove', poke);
  addEventListener('resize', fit);
  addEventListener('hashchange', () => { const h = /^#slide-(\d+)$/.exec(location.hash); if (h) show(+h[1] - 1); });

  slides.forEach(s => { s.hidden = true; });
  fit();
  const m = /^#slide-(\d+)$/.exec(location.hash);
  show(m ? (+m[1] - 1) : 0);
})();
