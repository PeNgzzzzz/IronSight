(() => {
  'use strict';

  const one = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const video = one('video');
  const screen = one('.screen');
  const chapters = all('[data-chapter]');
  const summary = one('#summary');
  const alert = one('[role=alert]');
  const hashTimes = new Map(chapters.map(a => [a.dataset.chapter, Number(a.dataset.time)]));
  hashTimes.set('search', 13);
  hashTimes.set('steps', 22);
  hashTimes.set('ramp', 4);

  const moments = [...hashTimes].sort((a, b) => b[1] - a[1]);
  const languages = all('[data-lang]');
  function setLanguageLinks(fragment) {
    for (const a of languages) a.hash = fragment;
  }
  function momentAt(time) {
    return moments.find(([, start]) => start <= time + 0.03)?.[0] || 'watch';
  }
  // Switch languages at the start of the scene the viewer has reached.
  languages.forEach(link => link.addEventListener('click', () => {
    if (pending !== null || video.currentTime > 0) setLanguageLinks(momentAt(pending ?? video.currentTime));
  }));

  function setChapter(time) {
    const current = chapters.filter(a => Number(a.dataset.time) <= time + 0.03).pop() || chapters[0];
    chapters.forEach(a => {
      if (a === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (summary.textContent !== current.dataset.text) summary.textContent = current.dataset.text;
  }

  // The preview never interrupts an active player or covers its controls.
  function preview(container, key) {
    const target = one(container + ' .peek');
    let request = 0;
    function dismiss() {
      request++;
      target.classList.remove('visible');
    }
    all(key).forEach((a,i) => {
      a.addEventListener('pointerenter', async () => {
        if (!fine.matches || (container === '.film' && video.readyState !== 0)) return;
        const id = ++request;
        const source = chapters[i].dataset.preview;
        const img = new Image();
        img.src = source;
        try { await img.decode(); } catch { return; }
        if (id !== request) return;
        target.src = source;
        target.hidden = false;
        requestAnimationFrame(() => {
          if (id === request) target.classList.add('visible');
        });
      });
      a.addEventListener('pointerleave', dismiss);
      a.addEventListener('click', dismiss);
    });
    return dismiss;
  }
  const clearHero = preview('.landscape', '.tabs a');
  const clearCover = preview('.film', '[data-chapter]');
  let pending = null;
  function seek(t) {
    if (video.readyState >= 1) {
      pending = null;
      video.currentTime = t;
    } else {
      pending = t;
      video.preload = 'metadata';
      if (video.networkState !== video.NETWORK_LOADING) video.load();
    }
  }
  video.addEventListener('loadedmetadata', () => {
    if (pending !== null) seek(pending);
  });
  video.addEventListener('play', clearCover);
  video.addEventListener('timeupdate', () => {
    if (pending === null) setChapter(video.currentTime);
  });
  video.addEventListener('error', () => { alert.hidden = false; });

  function jump(time, start) {
    clearCover();
    clearHero();
    setChapter(time);
    if (time || start || video.readyState) seek(time);
    if (start) {
      alert.hidden = true;
      const name = momentAt(time);
      history.replaceState(null, '', '#' + name);
      setLanguageLinks(name);
      video.play().catch(error => {
        if (!['AbortError','NotAllowedError'].includes(error.name)) alert.hidden = false;
      });
      video.focus({ preventScroll: true });
    }
    const theater = one('.theater');
    const stage = matchMedia('(max-width:760px)').matches || theater.offsetHeight > innerHeight ? screen : theater;
    stage.scrollIntoView({ behavior: start && !reduce.matches ? 'smooth' : 'instant', block: 'center' });
  }

  all('[data-time]').forEach(a => {
    a.addEventListener('click', ev => {
      if (ev.metaKey || ev.shiftKey || ev.ctrlKey || ev.altKey || ev.button !== 0) return;
      ev.preventDefault();
      jump(Number(a.dataset.time), true);
    });
  });

  // A shared chapter opens paused, even on browsers that allow automatic playback.
  function locate() {
    const key = location.hash.slice(1);
    setLanguageLinks(key);
    if (hashTimes.has(key)) {
      video.pause();
      jump(hashTimes.get(key), false);
    }
  }
  window.addEventListener('hashchange', locate);
  locate();

  const slides = all('.sky-view img');
  const label = one('.sky figcaption span');
  const toggle = one('.sky button');
  let current = 0;
  let active = false;
  let paused = reduce.matches;
  let clock;
  function tick() {
    const next = (current + 1) % slides.length;
    if (!slides[next].naturalWidth) return;
    slides[current].classList.remove('current');
    slides[current].setAttribute('aria-hidden', 'true');
    slides[next].classList.add('current');
    slides[next].removeAttribute('aria-hidden');
    label.textContent = slides[next].alt;
    current = next;
  }
  function sync() {
    clearInterval(clock);
    toggle.textContent = paused ? toggle.dataset.resume : toggle.dataset.pause;
    if (!paused && active && !document.hidden) clock = setInterval(tick, 3100);
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (!paused) tick();
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', () => { paused = reduce.matches; sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { active = entry.isIntersecting; sync(); }).observe(one('.weather'));
    const enter = new IntersectionObserver(entries => {
      let step = 0;
      entries.filter(entry => entry.isIntersecting).forEach(entry => {
        entry.target.style.setProperty('--lag', 65 * (step++ % 4) + 'ms');
        entry.target.classList.add('shown');
        enter.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -4% 0px' });
    all('.enter').forEach(el => enter.observe(el));
  } else {
    active = true;
  }
  sync();
})();
