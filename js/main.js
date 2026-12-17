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

  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Contadores numéricos (valor final já está no HTML) ---------- */
  const contadores = document.querySelectorAll('[data-count]');
  const formatarNumero = (valor, casas) =>
    casas > 0 ? valor.toFixed(casas).replace('.', ',') : String(Math.round(valor));

  const animarContador = (el) => {
    const alvo = parseFloat(el.dataset.count);
    if (!Number.isFinite(alvo)) return;
    const casas = parseInt(el.dataset.decimals || '0', 10);
    const duracao = 1100;
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min(1, Math.max(0, (agora - inicio) / duracao));
      const suave = 1 - Math.pow(1 - t, 3);
      el.textContent = formatarNumero(alvo * suave, casas);
      if (t < 1) requestAnimationFrame(passo);
      else el.textContent = formatarNumero(alvo, casas);
    };
    requestAnimationFrame(passo);
  };

  if (contadores.length > 0 && !semMovimento && 'IntersectionObserver' in window) {
    const obsContador = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animarContador(entry.target);
          obsContador.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    contadores.forEach((el) => obsContador.observe(el));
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

  /* ---------- Modalidades: capítulo pinado com scroll horizontal (desktop) ---------- */
  const pin = document.querySelector('[data-chapters]');
  if (pin) {
    const sticky = pin.querySelector('.modalities-sticky');
    const viewport = pin.querySelector('.modalities-viewport');
    const track = pin.querySelector('[data-chapters-track]');
    const capitulos = pin.querySelectorAll('.chapter');
    const barra = pin.querySelector('[data-chapters-bar]');
    const atual = pin.querySelector('[data-chapters-current]');
    const mqDesktop = window.matchMedia('(min-width: 900px)');
    let ativo = false;
    let distancia = 0;
    let inicioPin = 0;
    let ultimoIndice = -1;
    let framePendente = false;

    const topoDocumento = (el) => {
      let y = 0;
      let no = el;
      while (no) {
        y += no.offsetTop;
        no = no.offsetParent;
      }
      return y;
    };

    const aplicar = () => {
      framePendente = false;
      if (!ativo || distancia <= 0) return;
      const progresso = Math.min(1, Math.max(0, (window.scrollY - inicioPin) / distancia));
      track.style.transform = `translate3d(${(-progresso * distancia).toFixed(1)}px, 0, 0)`;
      if (barra) barra.style.transform = `scaleX(${progresso.toFixed(3)})`;
      if (atual && capitulos.length > 1) {
        const indice = Math.min(capitulos.length - 1, Math.round(progresso * (capitulos.length - 1)));
        if (indice !== ultimoIndice) {
          ultimoIndice = indice;
          atual.textContent = String(indice + 1).padStart(2, '0');
        }
      }
    };

    const pedirAplicar = () => {
      if (!ativo || framePendente) return;
      framePendente = true;
      requestAnimationFrame(aplicar);
    };

    const medir = () => {
      if (!ativo || !sticky || !viewport || !track) return;
      const alturaHeader = header ? header.offsetHeight : 0;
      inicioPin = topoDocumento(pin) - alturaHeader;
      distancia = Math.max(0, track.scrollWidth - viewport.clientWidth);
      pin.style.height = distancia > 0 ? `${sticky.offsetHeight + distancia}px` : '';
      ultimoIndice = -1;
      aplicar();
    };

    const desativar = () => {
      ativo = false;
      pin.classList.remove('is-pinned');
      pin.style.height = '';
      track.style.transform = '';
      if (barra) barra.style.transform = '';
      if (atual) atual.textContent = '01';
      ultimoIndice = -1;
    };

    const atualizarModo = () => {
      const deveAtivar = mqDesktop.matches && !semMovimento && capitulos.length > 1;
      if (deveAtivar) {
        if (!ativo) {
          ativo = true;
          pin.classList.add('is-pinned');
        }
        medir();
      } else if (ativo) {
        desativar();
      }
    };

    window.addEventListener('scroll', pedirAplicar, { passive: true });
    let timerResize = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(timerResize);
      timerResize = window.setTimeout(atualizarModo, 120);
    });
    if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', atualizarModo);
    window.addEventListener('load', atualizarModo);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(atualizarModo);
    atualizarModo();
  }

  /* ---------- Paralaxe leve da foto de "O espaço" ---------- */
  const fotoEspaco = document.querySelector('.estrutura-foto');
  if (fotoEspaco && !semMovimento && fotoEspaco.parentElement) {
    const secaoEspaco = fotoEspaco.parentElement;
    let frameFoto = false;
    const moverFoto = () => {
      frameFoto = false;
      const rect = secaoEspaco.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progresso = (rect.top + rect.height / 2 - window.innerHeight / 2) / (window.innerHeight + rect.height);
      const deslocamento = Math.max(-1, Math.min(1, progresso)) * 36;
      fotoEspaco.style.transform = `translate3d(0, ${deslocamento.toFixed(1)}px, 0) scale(1.12)`;
    };
    const pedirFoto = () => {
      if (frameFoto) return;
      frameFoto = true;
      requestAnimationFrame(moverFoto);
    };
    moverFoto();
    window.addEventListener('scroll', pedirFoto, { passive: true });
    window.addEventListener('resize', pedirFoto);
  }
});