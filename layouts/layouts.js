/* =====================================================
   UNIVO · SISTEMA DE LAYOUTS
   Inyecta header/footer compartidos y su CSS.
   Logo: assets/logo.mp4 (único logo, sin texto).
   Header y footer en blanco puro (#ffffff).
   "Legal" solo aparece en el footer.
   ===================================================== */
(function () {
  'use strict';

  var BRAND    = 'UNIVO';
  var WHATSAPP = 'https://wa.me/50300000000';

  /* Header: sin "Legal" ni "Catálogo" */
  var NAV_HEADER = [
    { page: 'inicio',         href: 'index.html',          label: 'Inicio'    },
    { page: 'novedades',      href: 'novedades.html',      label: 'Novedades' },
    { page: 'sedes',          href: 'sedes.html',          label: 'Sedes'     },
    { page: 'sobre-nosotros', href: 'sobre-nosotros.html', label: 'Nosotros'  },
    { page: 'tienda',         href: 'tienda.html',         label: 'Tienda'    }
  ];

  /* Footer: incluye "Legal" */
  var NAV_FOOTER = NAV_HEADER.concat([
    { page: 'legal', href: 'legal.html', label: 'Legal' }
  ]);

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function activePage() {
    return (document.body && document.body.getAttribute('data-page')) || '';
  }

  function buildLogoVideo(className) {
    return '<video class="' + className + '"' +
      ' src="assets/logo.mp4"' +
      ' muted loop playsinline preload="metadata"' +
      ' aria-hidden="true"' +
      (prefersReducedMotion ? '' : ' autoplay') +
      '></video>';
  }

  /* ---------------- HEADER ---------------- */
  function buildHeader() {
    var current = activePage();
    var links = NAV_HEADER.map(function (i) {
      var active = i.page === current;
      return '<a class="site-nav__link' + (active ? ' is-active' : '') + '"' +
        ' href="' + i.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' +
        esc(i.label) + '</a>';
    }).join('');

    return '' +
      '<header class="site-header">' +
        '<div class="site-header__inner">' +
          '<a class="site-header__brand" href="index.html" aria-label="' + esc(BRAND) + ' — Inicio">' +
            buildLogoVideo('site-header__logo') +
          '</a>' +
          '<nav class="site-nav" aria-label="Navegación principal">' + links + '</nav>' +
          '<div class="site-header__actions">' +
            '<a class="site-header__cta" href="' + WHATSAPP + '" target="_blank" rel="noopener noreferrer">Consultar</a>' +
            '<button type="button" class="site-header__toggle" aria-expanded="false" aria-controls="site-mobile-nav" aria-label="Abrir menú">' +
              '<span></span><span></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<nav class="site-mobile-nav" id="site-mobile-nav" aria-label="Navegación móvil" hidden>' +
          links +
          '<a class="site-mobile-nav__cta" href="' + WHATSAPP + '" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>' +
        '</nav>' +
      '</header>';
  }

  /* ---------------- FOOTER ---------------- */
  function buildFooter() {
    var year  = new Date().getFullYear();
    var links = NAV_FOOTER.map(function (i) {
      return '<li><a href="' + i.href + '">' + esc(i.label) + '</a></li>';
    }).join('');

    return '' +
      '<footer class="site-footer">' +
        '<div class="site-footer__inner">' +
          '<div class="site-footer__brand">' +
            '<a class="site-footer__brand-link" href="index.html" aria-label="' + esc(BRAND) + ' — Inicio">' +
              buildLogoVideo('site-footer__logo') +
            '</a>' +
            '<p class="site-footer__tagline">Ropa y estilo para distintas formas de ser.</p>' +
          '</div>' +
          '<div class="site-footer__cols">' +
            '<div class="site-footer__col"><h2>Navegación</h2><ul>' + links + '</ul></div>' +
            '<div class="site-footer__col"><h2>Información</h2><ul>' +
              '<li><a href="legal.html">Términos y condiciones</a></li>' +
              '<li><a href="legal.html#privacidad">Privacidad</a></li>' +
              '<li><a href="legal.html#compras">Política de compras</a></li>' +
              '<li><a href="legal.html#cambios">Cambios y devoluciones</a></li>' +
            '</ul></div>' +
            '<div class="site-footer__col"><h2>Contacto</h2><ul>' +
              '<li><a href="' + WHATSAPP + '" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>' +
              '<li><a href="sedes.html">Sede central</a></li>' +
              '<li><a href="tienda.html">Cómo comprar</a></li>' +
            '</ul></div>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer__bottom">' +
          '<span>© ' + year + ' ' + esc(BRAND) + '</span>' +
          '<span>El Salvador</span>' +
        '</div>' +
      '</footer>';
  }

  /* ---------------- CSS inyectado ---------------- */
  function injectCSS() {
    if (document.getElementById('uv-layouts-css')) return;

    var css = `
      /* ============ HEADER (blanco puro) ============ */
      .site-header {
        position: relative;
        z-index: 50;
        background: #ffffff;
        border-bottom: 2px solid #06315d;
        font-family: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif;
        color: #06315d;
      }
      .site-header__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        width: min(92%, 1440px);
        min-height: 78px;
        margin-inline: auto;
      }
      .site-header__brand {
        display: inline-flex;
        align-items: center;
        color: inherit;
        text-decoration: none;
      }
      .site-header__logo {
        display: block;
        height: 40px;
        width: auto;
        max-width: 180px;
        object-fit: contain;
        object-position: left center;
      }
      .site-nav {
        display: none;
        align-items: center;
        gap: 28px;
      }
      .site-nav__link {
        position: relative;
        padding: 6px 0;
        color: #06315d;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.2px;
        text-decoration: none;
        text-transform: uppercase;
        opacity: 0.78;
        transition: opacity 0.25s, color 0.25s;
      }
      .site-nav__link:hover,
      .site-nav__link.is-active {
        opacity: 1;
        color: #06315d;
      }
      .site-nav__link.is-active::after {
        content: "";
        position: absolute;
        left: 0; right: 0; bottom: -2px;
        height: 2.5px;
        background: #f6b715;
      }
      .site-header__actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .site-header__cta {
        display: none;
        align-items: center;
        padding: 12px 22px;
        border: 2px solid #06315d;
        background: #06315d;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.4px;
        text-decoration: none;
        text-transform: uppercase;
        transition: 0.25s;
      }
      .site-header__cta:hover {
        background: #f6b715;
        border-color: #f6b715;
        color: #06315d;
      }
      .site-header__toggle {
        display: inline-flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        width: 42px;
        height: 42px;
        padding: 0 10px;
        border: 1px solid rgba(6, 49, 93, 0.22);
        background: transparent;
        cursor: pointer;
      }
      .site-header__toggle span {
        display: block;
        height: 2px;
        background: #06315d;
        transition: 0.3s;
      }
      .site-header__toggle[aria-expanded="true"] span:nth-child(1) {
        transform: translateY(4px) rotate(45deg);
      }
      .site-header__toggle[aria-expanded="true"] span:nth-child(2) {
        transform: translateY(-4px) rotate(-45deg);
      }
      .site-mobile-nav {
        display: flex;
        flex-direction: column;
        padding: 16px 4%;
        border-top: 1px solid rgba(6, 49, 93, 0.12);
        background: #ffffff;
      }
      .site-mobile-nav[hidden] { display: none; }
      .site-mobile-nav .site-nav__link {
        padding: 14px 0;
        border-bottom: 1px solid rgba(6, 49, 93, 0.1);
        opacity: 1;
      }
      .site-mobile-nav .site-nav__link.is-active { color: #0d9b9a; }
      .site-mobile-nav .site-nav__link.is-active::after { display: none; }
      .site-mobile-nav__cta {
        margin-top: 16px;
        padding: 14px 18px;
        background: #06315d;
        color: #ffffff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.4px;
        text-align: center;
        text-decoration: none;
        text-transform: uppercase;
      }

      /* ============ FOOTER (blanco puro / azul marino y turquesa) ============ */
      .site-footer {
        background-color: #ffffff !important;
        color: #06315d !important;
        border-top: 3px solid #f6b715;
        font-family: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif;
      }
      .site-footer,
      .site-footer *,
      .site-footer p,
      .site-footer h2,
      .site-footer span,
      .site-footer a {
        color: #06315d !important;
      }
      .site-footer a {
        text-decoration: none;
      }
      .site-footer a:hover { color: #0d9b9a !important; }
      .site-footer__inner {
        display: grid;
        grid-template-columns: 1fr;
        gap: 40px;
        width: min(92%, 1440px);
        margin-inline: auto;
        padding: 60px 0 45px;
      }
      .site-footer__brand-link {
        display: inline-block;
        text-decoration: none;
      }
      .site-footer__logo {
        display: block;
        height: 90px;
        width: auto;
        max-width: 260px;
        object-fit: contain;
        object-position: left center;
      }
      .site-footer__tagline {
        margin: 16px 0 0;
        font-size: 13px;
        line-height: 1.7;
      }
      .site-footer__cols {
        display: grid;
        grid-template-columns: 1fr;
        gap: 30px;
      }
      .site-footer__col h2 {
        display: inline-block;
        margin: 0 0 16px;
        padding-bottom: 4px;
        border-bottom: 2px solid #00c7c2;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
      }
      .site-footer__col ul {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .site-footer__col a { font-size: 12px; font-weight: 500; }
      .site-footer__bottom {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 12px;
        width: min(92%, 1440px);
        margin-inline: auto;
        padding: 22px 0 28px;
        border-top: 1px solid rgba(6, 49, 93, 0.14);
        font-size: 11px;
        font-weight: 600;
      }

      @media (min-width: 640px) {
        .site-footer__inner { grid-template-columns: 1fr 1.3fr; gap: 60px; padding: 80px 0 60px; }
        .site-footer__cols  { grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .site-footer__logo  { height: 110px; }
      }
      @media (min-width: 960px) {
        .site-header__inner { min-height: 90px; }
        .site-header__logo  { height: 52px; max-width: 220px; }
        .site-nav            { display: flex; }
        .site-header__cta    { display: inline-flex; }
        .site-header__toggle { display: none; }
        .site-mobile-nav     { display: none !important; }
      }
    `;

    var style = document.createElement('style');
    style.id = 'uv-layouts-css';
    style.textContent = css;
    document.head.appendChild(style);
  }

  /* ---------------- Menú móvil ---------------- */
  function initMobileMenu() {
    var toggle = document.querySelector('.site-header__toggle');
    var nav    = document.getElementById('site-mobile-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
      nav.hidden = open;
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.hidden = true;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !nav.hidden) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.hidden = true;
        toggle.focus();
      }
    });
  }

  /* ---------------- Montaje ---------------- */
  function mount() {
    injectCSS();

    var headerSlot = document.querySelector('[data-layout="header"]');
    if (headerSlot) {
      headerSlot.innerHTML = buildHeader();
      initMobileMenu();
    }

    var footerSlot = document.querySelector('[data-layout="footer"]');
    if (footerSlot) {
      footerSlot.innerHTML = buildFooter();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
