(() => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.main-nav');
  const links = [...document.querySelectorAll('.nav-link')];
  const glider = document.querySelector('.nav-glider');
  const toggle = document.querySelector('.menu-toggle');
  const sections = [...document.querySelectorAll('main section[id]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const positionGlider = (link) => {
    if (!glider || !link || window.innerWidth <= 760) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    glider.style.width = linkRect.width + 'px';
    glider.style.transform = 'translateX(' + (linkRect.left - navRect.left) + 'px)';
  };

  links.forEach(link => {
    link.addEventListener('mouseenter', () => positionGlider(link));
    link.addEventListener('focus', () => positionGlider(link));
    link.addEventListener('click', () => {
      links.forEach(item => item.classList.toggle('active', item === link));
      nav.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });
  nav?.addEventListener('mouseleave', () => positionGlider(document.querySelector('.nav-link.active')));
  window.addEventListener('resize', () => positionGlider(document.querySelector('.nav-link.active')));

  const onScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 35);
    let current = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) current = section.id;
    });
    links.forEach(link => {
      const active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', active);
      if (active) positionGlider(link);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  window.addEventListener('load', () => positionGlider(document.querySelector('.nav-link.active')));

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  window.addEventListener('load', () => {
    document.querySelector('.loader')?.classList.add('done');
    document.body.classList.remove('loading');
  });
  document.body.classList.add('loading');
  window.addEventListener('load', () => document.body.classList.remove('loading'));
})();