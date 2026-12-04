// =========================================================
//    Antonelli Pilates e Personal — main.js
//    Comportamentos: menu mobile, header ao rolar,
//    revelação de blocos e accordion do FAQ.
//    Sem dependências externas.
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const body = document.body;

  /* ---------- Menu mobile (drawer) ---------- */
  const setMenu = (aberto) => {
    if (!nav || !menuToggle) return;
    nav.classList.toggle('is-open', aberto);
    menuToggle.setAttribute('aria-expanded', String(aberto));
    menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    body.classList.toggle('menu-aberto', aberto);
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('is-open'));
    });

    // Fecha ao clicar em um link
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Fecha com Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Fecha ao clicar fora do cabeçalho
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('is-open')) return;
      if (!e.target.closest('.site-header')) setMenu(false);
    });

    // Fecha ao voltar para o layout desktop
    window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Sombra do header ao rolar ---------- */
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Revelação de blocos ao rolar ---------- */
  const revelar = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revelar.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revelar.forEach((el) => observer.observe(el));
  } else {
    revelar.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- FAQ: accordion (fecha o item aberto) ---------- */
  const itensFaq = document.querySelectorAll('.faq-list details');
  itensFaq.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        itensFaq.forEach((outro) => {
          if (outro !== item) outro.open = false;
        });
      }
    });
  });

  /* ---------- Marca a seção visível no menu ---------- */
  const secoes = document.querySelectorAll('section[id]');
  const linksMenu = document.querySelectorAll('.nav a[href^="#"]');
  if ('IntersectionObserver' in window && secoes.length > 0 && linksMenu.length > 0) {
    const ativo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          linksMenu.forEach((link) => {
            const correspondente = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('is-active', correspondente);
            if (correspondente) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secoes.forEach((secao) => ativo.observe(secao));
  }
});