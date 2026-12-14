(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const WHATSAPP_NUMBER = ''; // Preencher após autorização do cliente: código do país + DDD + número, sem símbolos.

  // Cabeçalho, navegação mobile e barra de progresso.
  const header = $('.site-header');
  const menuToggle = $('.menu-toggle');
  const navLinks = $('.nav-links');
  const progress = $('.top-progress span');
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 30);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? y / max * 100 : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    navLinks?.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    navLinks?.classList.remove('open');
    document.body.classList.remove('menu-open');
  }));

  // Entradas suaves ao rolar.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Parallax discreto no hero, desativado para toque e movimento reduzido.
  const hero = $('.hero');
  const heroMedia = $('.hero-media');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hero && heroMedia && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      heroMedia.style.setProperty('--pointer-x', (x * -10) + 'px');
      heroMedia.style.setProperty('--pointer-y', (y * -8) + 'px');
      heroMedia.style.transform = 'scale(1.1) translate3d(' + (x * -10) + 'px,' + (y * -8) + 'px,0)';
    });
    hero.addEventListener('pointerleave', () => { heroMedia.style.transform = ''; });
  }

  // Filtros de segmentos.
  const filters = $$('.filter-button');
  const serviceCards = $$('.service-card');
  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    serviceCards.forEach(card => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
    });
    const count = serviceCards.filter(card => !card.hidden).length;
    const status = $('#filter-status');
    if (status) status.textContent = count + (count === 1 ? ' serviço exibido.' : ' serviços exibidos.');
  }));

  // Orçamento / mensagem demonstrativa.
  const quoteDialog = $('#quote-dialog');
  const quoteForm = $('#quote-form');
  const serviceSelect = $('#quote-service');
  const detailField = $('#quote-details');
  const feedback = $('#quote-feedback');
  const buildMessage = () => {
    const service = serviceSelect?.value || 'um projeto';
    const detail = detailField?.value.trim();
    return 'Olá, Petrodrone! Gostaria de conversar sobre ' + service.toLowerCase() + '.' + (detail ? ' ' + detail : '');
  };
  const openQuote = (service = '') => {
    if (!quoteDialog) return;
    if (serviceSelect) serviceSelect.value = service;
    if (detailField) detailField.value = '';
    if (feedback) feedback.textContent = '';
    quoteDialog.showModal();
  };
  $$('[data-quote]').forEach(button => button.addEventListener('click', () => openQuote(button.dataset.quote || '')));
  quoteForm?.addEventListener('submit', event => event.preventDefault());
  $('#send-whatsapp')?.addEventListener('click', () => {
    const phone = WHATSAPP_NUMBER.replace(/\D/g, '');
    const url = phone
      ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(buildMessage())
      : 'https://wa.me/?text=' + encodeURIComponent(buildMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
    if (feedback) feedback.textContent = phone
      ? 'Mensagem preparada no WhatsApp. Revise antes de enviar.'
      : 'Demonstração: escolha um contato no WhatsApp. Nenhum número real está configurado.';
  });
  $('#copy-message')?.addEventListener('click', async () => {
    const message = buildMessage();
    try {
      await navigator.clipboard.writeText(message);
      if (feedback) feedback.textContent = 'Mensagem copiada para a área de transferência.';
    } catch {
      if (feedback) feedback.textContent = message;
    }
  });

  // Galeria em lightbox com créditos visíveis.
  const lightbox = $('#image-dialog');
  const lightboxImage = $('#lightbox-image');
  const lightboxTitle = $('#lightbox-title');
  const lightboxSource = $('#lightbox-source');
  $$('.portfolio-card').forEach(card => card.addEventListener('click', () => {
    if (!lightbox) return;
    const image = $('img', card);
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = card.dataset.title || 'Perspectiva aérea';
    lightboxSource.href = card.dataset.source;
    lightbox.showModal();
  }));

  // Fechar diálogos pelo botão, clique externo ou Escape (nativo).
  $$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => {
    button.closest('dialog')?.close();
  }));
  [quoteDialog, lightbox].filter(Boolean).forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  });

  // Destaque de navegação conforme a seção visível.
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$('.nav-links a').forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', active);
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }
})();