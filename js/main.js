/* gue`s BBQ – Testversion: Interaktionen */
(() => {
  const EMAIL = 'office@guentherkofler.at';

  // Jahr im Footer
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Navigation: Hintergrund beim Scrollen + Burger-Menü
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const links = document.getElementById('navLinks');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  burger?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); burger.classList.remove('open'); document.body.style.overflow = '';
  }));

  // Aktiven Menüpunkt markieren
  const sections = [...document.querySelectorAll('section[id]')];
  const navMap = {};
  links?.querySelectorAll('a[href^="#"]').forEach(a => navMap[a.getAttribute('href').slice(1)] = a);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && navMap[e.target.id]) {
        Object.values(navMap).forEach(a => a.classList.remove('active'));
        navMap[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  // Reveal-Animationen
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  // Glut-Partikel im Hero
  const canvas = document.getElementById('embers');
  if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w, h, parts = [];
    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    resize(); window.addEventListener('resize', resize);
    const spawn = () => ({ x: Math.random() * w, y: h + 10, r: Math.random() * 2.2 + .6,
      vy: -(Math.random() * 1.2 + .4), vx: (Math.random() - .5) * .6, life: 0, max: 200 + Math.random() * 200 });
    for (let i = 0; i < 60; i++) { const p = spawn(); p.y = Math.random() * h; parts.push(p); }
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p, i) => {
        p.x += p.vx + Math.sin(p.life / 20) * .3; p.y += p.vy; p.life++;
        const a = Math.max(0, 1 - p.life / p.max);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,${120 + Math.random() * 60 | 0},50,${a})`;
        ctx.shadowBlur = 12; ctx.shadowColor = '#ff6a2b'; ctx.fill();
        if (p.life > p.max || p.y < -10) parts[i] = spawn();
      });
      requestAnimationFrame(tick);
    };
    tick();
  }

  // Lightbox für Galerie + Lounge
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('img');
  const imgs = [...document.querySelectorAll('.masonry img, .lounge-grid img')];
  let idx = 0;
  const big = src => src.replace(/w=\d+/, 'w=1800');
  const show = i => { idx = (i + imgs.length) % imgs.length; lbImg.src = big(imgs[idx].src); lbImg.alt = imgs[idx].alt; };
  imgs.forEach((img, i) => img.addEventListener('click', () => { show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }));
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = e => { e.stopPropagation(); show(idx - 1); };
  lb.querySelector('.lb-next').onclick = e => { e.stopPropagation(); show(idx + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Formulare (Testversion: öffnet E-Mail-Programm mit vorausgefüllter Nachricht)
  const toast = document.getElementById('toast');
  const notify = msg => { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500); };
  document.querySelectorAll('form.form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const body = [...new FormData(form)].map(([k, v]) => `${k}: ${v}`).join('\n');
      const subject = form.dataset.subject || 'Anfrage über die Website';
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      notify('Vielen Dank für deine Anfrage! ✨');
      form.reset();
    });
  });
})();
