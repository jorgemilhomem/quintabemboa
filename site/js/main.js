(() => {
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const top = document.querySelector('.top');

  // Cabeçalho: transparente só sobre o hero.
  const onScroll = () => top.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu em telemóvel.
  const btn = top.querySelector('.menu-btn');
  if (btn) {
  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    top.classList.toggle('open', open);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  top.querySelector('nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); btn.focus(); }
  });
  }

  // Mapa: a Google só é contactada depois do clique.
  document.querySelectorAll('.map-load').forEach((button) => button.addEventListener('click', () => {
    const box = button.closest('.map');
    const frame = document.createElement('iframe');
    frame.src = box.dataset.src;
    frame.title = box.dataset.title;
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    box.replaceChildren(frame);
    box.classList.add('loaded');
    frame.focus();
  }));

  // Origem da visita (utm_*): passa de página em página pelo endereço, sem cookies nem armazenamento.
  const campaign = [...new URLSearchParams(location.search)].filter(([k]) => /^utm_(source|medium|campaign)$/.test(k));
  if (campaign.length) {
    document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const url = new URL(a.getAttribute('href'), location.origin);
      campaign.forEach(([k, v]) => url.searchParams.set(k, v));
      a.setAttribute('href', url.pathname + url.search + url.hash);
    });
  }

  // Revelações discretas.
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // "Um dia na quinta": o scroll conduz a sequência.
  const day = document.querySelector('.day');
  if (day) {
    const track = day.querySelector('.day-track');
    const steps = [...day.querySelectorAll('.day-step')];
    const clamp = (v) => Math.min(1, Math.max(0, v));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      // A sequência ocupa o ecrã inteiro: o cabeçalho sai enquanto dura.
      top.classList.toggle('away', rect.top <= 1 && rect.bottom >= window.innerHeight - 1);
      const pos = clamp(-rect.top / span) * (steps.length - 1);
      steps.forEach((step, i) => {
        // Cada fotografia entra por cima da anterior, na segunda metade do intervalo.
        const t = i === 0 ? 1 : clamp((pos - (i - 1) - 0.3) / 0.6);
        const d = pos - i;
        step.firstElementChild.style.opacity = t;
        step.firstElementChild.style.transform = `scale(${1.08 - 0.06 * clamp((d + 1) / 2)})`;
        const cap = step.lastElementChild;
        const o = clamp(1 - (Math.abs(d) - 0.25) / 0.2);
        cap.style.opacity = o;
        cap.style.transform = `translateY(${(1 - o) * 16}px)`;
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const apply = () => {
      const on = !motion.matches;
      day.classList.toggle('is-cine', on);
      if (on) {
        // A sequência precisa de todas as fotografias antes de o visitante lá chegar.
        window.addEventListener('scroll', queue, { passive: true });
        window.addEventListener('resize', queue);
        paint();
      } else {
        window.removeEventListener('scroll', queue);
        window.removeEventListener('resize', queue);
        top.classList.remove('away');
        steps.forEach((s) => [...s.children].forEach((c) => { c.style.opacity = ''; c.style.transform = ''; }));
      }
    };
    motion.addEventListener('change', apply);
    apply();
    new IntersectionObserver((entries, io) => {
      if (entries[0].isIntersecting) {
        day.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
        io.disconnect();
      }
    }, { rootMargin: '100% 0px' }).observe(day);
  }

  // Vídeo de entrada: só depois da página, nunca com movimento reduzido ou poupança de dados.
  const hero = document.querySelector('.hero[data-video]');
  const saving = () => navigator.connection?.saveData || window.matchMedia('(prefers-reduced-data: reduce)').matches;
  function startVideo() {
    if (motion.matches || saving()) return;
    const sources = JSON.parse(hero.dataset.video);
    const narrow = window.matchMedia(hero.dataset.narrow).matches;
    const list = (narrow ? sources.narrow : sources.wide).length
      ? (narrow ? sources.narrow : sources.wide)
      : (narrow ? sources.wide : sources.narrow);
    if (!list.length) return;
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, autoplay: true, preload: 'auto' });
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;
    for (const s of list) {
      const el = document.createElement('source');
      el.src = s.src;
      el.type = s.type;
      video.append(el);
    }
    const toggle = hero.querySelector('.video-toggle');
    let userPaused = false;
    const label = () => {
      toggle.classList.toggle('is-paused', video.paused);
      toggle.setAttribute('aria-label', video.paused ? toggle.dataset.play : toggle.dataset.pause);
    };
    video.addEventListener('playing', () => { video.classList.add('on'); toggle.hidden = false; label(); });
    video.addEventListener('pause', label);
    // Se o autoplay for bloqueado, fica a fotografia e o botão permite reproduzir.
    toggle.addEventListener('click', () => {
      userPaused = !video.paused;
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    hero.querySelector('.hero-media').append(video);
    video.play().catch(() => { toggle.hidden = false; label(); });
    new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) video.pause();
      else if (!userPaused) video.play().catch(() => {});
    }).observe(hero);
    motion.addEventListener('change', () => {
      if (motion.matches) { video.pause(); video.classList.remove('on'); toggle.hidden = true; userPaused = true; }
    });
  }
  if (hero) {
    if (document.readyState === 'complete') startVideo();
    else window.addEventListener('load', startVideo, { once: true });
  }
  // Rodapé: acordeões fechados só no telemóvel; no ecrã largo ficam abertos e o resumo não é focável.
  const narrow = window.matchMedia('(max-width: 860px)');
  const foot = document.querySelectorAll('footer .foot-acc');
  const contactsAcc = document.querySelector('footer details[data-group="contactos"]');
  const setFoot = () => foot.forEach((d) => {
    const s = d.querySelector(':scope > summary');
    d.open = !narrow.matches;
    if (narrow.matches) s.removeAttribute('tabindex'); else s.setAttribute('tabindex', '-1');
  });
  // Ligação #contactos (hash ou menu): abre o grupo Contactos no telemóvel.
  const openContacts = () => { if (narrow.matches && contactsAcc && location.hash === '#contactos') contactsAcc.open = true; };
  if (foot.length) {
    setFoot();
    openContacts();
    narrow.addEventListener('change', () => { setFoot(); openContacts(); });
    window.addEventListener('hashchange', openContacts);
    document.addEventListener('click', (e) => {
      if (narrow.matches && contactsAcc && e.target.closest('a[href="#contactos"]')) contactsAcc.open = true;
    });
  }
  root.classList.add('ready');
})();
