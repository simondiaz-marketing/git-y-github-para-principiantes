(() => {
  const portfolioUrl = 'https://simondiaz-marketing.vercel.app/';
  const profileImage = 'https://simondiaz-marketing.vercel.app/assets/img/perfil.jpg';
  const socialUrl = 'https://www.instagram.com/simondiaz.marketing';
  const youtubeUrl = 'https://www.youtube.com/@simondiaz.marketingdigital';
  const layout = document.querySelector('.layout');
  const sidebar = document.querySelector('.side');
  const header = document.querySelector('.top');

  document.querySelector('style')?.remove();
  document.documentElement.classList.add('js-ready');

  const brand = document.querySelector('.brand');
  if (brand) {
    brand.removeAttribute('target');
    brand.removeAttribute('rel');
    brand.innerHTML = 'Simón Díaz <span>· Marketing Digital</span>';
    brand.setAttribute('aria-label', 'Volver al inicio de la guía');
  }

  if (sidebar) {
    const sidebarTitle = sidebar.querySelector('strong');
    const toggle = document.createElement('button');
    toggle.className = 'side-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Minimizar barra lateral');
    toggle.innerHTML = '<span class="side-toggle-icon" aria-hidden="true">‹</span><span class="side-toggle-label">Minimizar menú</span>';
    sidebar.insertBefore(toggle, sidebarTitle);

    sidebar.querySelectorAll('nav a').forEach((link, index) => {
      const numbered = link.textContent.trim().match(/^(\d+)\s*·/);
      if (numbered) link.dataset.short = numbered[1];
      else if (link.dataset.page === 'inicio') link.dataset.short = '⌂';
      else if (link.dataset.page === 'asistente') link.dataset.short = 'IA';
      else link.dataset.short = String(index + 1).padStart(2, '0');
    });
    const navigation = sidebar.querySelector('nav');

    const profileCard = document.createElement('section');
    profileCard.className = 'personal-card';
    profileCard.innerHTML = `<img src="${profileImage}" alt="Retrato de Simón Díaz" loading="lazy"><div><strong>Simón Díaz</strong><span>Marketing Digital · Posadas, Misiones</span></div><a href="${portfolioUrl}" target="_blank" rel="noopener noreferrer">Conocé mi trabajo ↗</a><a href="${socialUrl}" target="_blank" rel="noopener noreferrer">@simondiaz.marketing ↗</a><a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">Canal de YouTube ↗</a>`;
    sidebar.appendChild(profileCard);

    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-trigger';
    menuButton.type = 'button';
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-controls', 'guide-navigation');
    menuButton.innerHTML = '<span aria-hidden="true">☰</span> Menú';
    if (header) header.insertBefore(menuButton, header.querySelector('.small'));
    sidebar.querySelector('nav')?.setAttribute('id', 'guide-navigation');

    const backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);

    const closeMobileMenu = () => {
      sidebar.classList.remove('mobile-open');
      backdrop.classList.remove('is-visible');
      menuButton.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isCollapsed = layout.classList.toggle('sidebar-collapsed');
      toggle.setAttribute('aria-expanded', String(!isCollapsed));
      toggle.setAttribute('aria-label', isCollapsed ? 'Expandir barra lateral' : 'Minimizar barra lateral');
      toggle.querySelector('.side-toggle-icon').textContent = isCollapsed ? '›' : '‹';
      toggle.querySelector('.side-toggle-label').textContent = isCollapsed ? 'Expandir menú' : 'Minimizar menú';
    });

    menuButton.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('mobile-open');
      backdrop.classList.toggle('is-visible', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    backdrop.addEventListener('click', closeMobileMenu);
    sidebar.querySelectorAll('nav a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    });
  }

  const topNav = document.querySelector('.top-nav');
  const topMenuButton = document.querySelector('.top-menu-btn');
  if (topNav && topMenuButton) {
    const setMenuOpen = (open) => {
      topNav.classList.toggle('is-open', open);
      topMenuButton.setAttribute('aria-expanded', String(open));
    };

    topMenuButton.addEventListener('click', () => {
      setMenuOpen(!topNav.classList.contains('is-open'));
    });

    topNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    topNav.querySelectorAll('details').forEach((details) => {
      details.addEventListener('toggle', () => {
        if (!details.open) return;
        topNav.querySelectorAll('details').forEach((other) => {
          if (other !== details) other.open = false;
        });
      });
    });

    document.addEventListener('click', (event) => {
      if (topNav.contains(event.target) || topMenuButton.contains(event.target)) return;
      topNav.querySelectorAll('details[open]').forEach((details) => { details.open = false; });
      setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      topNav.querySelectorAll('details[open]').forEach((details) => { details.open = false; });
      setMenuOpen(false);
    });
  }

  const logoByResource = {
    'VS Code': 'visualstudiocode',
    Git: 'git',
    GitHub: 'github',
    'GitHub CLI (gh)': 'github',
    // OpenCode recién está en Simple Icons v16+; VS Code salió en v13, por eso v12 para el resto.
    OpenCode: 'https://cdn.jsdelivr.net/npm/simple-icons@16.41.0/icons/opencode.svg',
    'Git Bash': 'git',
  };

  document.querySelectorAll('#herramientas .card').forEach((card) => {
    const name = card.querySelector('h3')?.textContent.trim();
    const icon = logoByResource[name];
    if (!icon) return;

    const image = document.createElement('img');
    image.className = 'resource-mark';
    image.src = icon.startsWith('http')
      ? icon
      : `https://cdn.jsdelivr.net/npm/simple-icons@12/icons/${icon}.svg`;
    image.alt = '';
    image.loading = 'lazy';
    image.setAttribute('aria-hidden', 'true');
    image.addEventListener('error', () => image.remove(), { once: true });
    card.insertBefore(image, card.firstChild);
  });

  const footer = document.querySelector('footer');
  if (footer) {
    footer.innerHTML = `Una guía de <a href="${portfolioUrl}" target="_blank" rel="noopener noreferrer">Simón Díaz · Marketing Digital</a>. <a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">Ver el canal de YouTube ↗</a>. El código lo ejecutás vos; la decisión también.`;
  }

  const revealItems = document.querySelectorAll('.hero, .chapter');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    revealItems.forEach((item) => {
      item.classList.add('reveal');
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('.top-nav a, .side nav a');
  if (navLinks.length) {
    const currentPage = document.body.dataset.page || 'inicio';
    navLinks.forEach((link) => {
      const isActive = link.dataset.page === currentPage;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'particle-field';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const context = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (context && !reducedMotion.matches) {
    const particles = [];
    let width = 0;
    let height = 0;
    let animationFrame = 0;

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(42, Math.max(16, Math.floor((width * height) / 28000)));
      particles.length = 0;
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.5,
          speed: Math.random() * 0.16 + 0.035,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const renderParticles = (time) => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        const drift = Math.sin(time * 0.00025 + particle.phase) * 0.25;
        particle.y -= particle.speed;
        particle.x += drift;
        if (particle.y < -4) particle.y = height + 4;
        if (particle.x < -4) particle.x = width + 4;
        if (particle.x > width + 4) particle.x = -4;
        context.beginPath();
        context.fillStyle = 'rgba(177, 194, 255, 0.38)';
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = window.requestAnimationFrame(renderParticles);
    };

    resizeCanvas();
    animationFrame = window.requestAnimationFrame(renderParticles);
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
      } else {
        animationFrame = window.requestAnimationFrame(renderParticles);
      }
    });
    reducedMotion.addEventListener?.('change', (event) => {
      if (event.matches) window.cancelAnimationFrame(animationFrame);
      else animationFrame = window.requestAnimationFrame(renderParticles);
    });
  }
})();